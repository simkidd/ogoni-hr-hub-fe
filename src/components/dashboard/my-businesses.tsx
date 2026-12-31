"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  businessDefaults,
  BusinessFields,
  businessSchema,
} from "@/components/business/business-fields";
import { FactList } from "@/components/site/record-list";
import { textLink } from "@/components/site/section";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import {
  useCreateBusiness,
  useUpdateBusiness,
} from "@/hooks/mutations/use-save-business";
import { useMyBusinesses } from "@/hooks/queries/use-businesses";
import { useLocations } from "@/hooks/queries/use-locations";
import { useProfile } from "@/hooks/queries/use-profile";
import { formatDate, joined, placeOf, years } from "@/lib/format";
import type { MyBusiness } from "@/interfaces/business.interface";
import { ContactDetails } from "./contact-details";
import { card, Nothing, PageHead, Panel, Tag } from "./parts";
import { BusinessNotice } from "./verification-notice";

export function MyBusinesses() {
  const businesses = useMyBusinesses();
  const locations = useLocations();
  const profile = useProfile();
  const [open, setOpen] = useState<{ business?: MyBusiness } | null>(null);
  const close = () => setOpen(null);
  return (
    <>
      <PageHead
        title="My business"
        intro="What customers and funders see, and how we reach you."
      >
        <Button type="button" variant="outline" onClick={() => setOpen({})}>
          Add a business
        </Button>
      </PageHead>
      <QueryState queries={[businesses, locations, profile]}>
        {() => (
          <>
            {businesses.data!.length ? (
              businesses.data!.map((b) => (
                <Business
                  key={b.id}
                  business={b}
                  onEdit={() => setOpen({ business: b })}
                />
              ))
            ) : (
              <Nothing>You have not added a business yet.</Nothing>
            )}
            <Panel title="Your contact details">
              <ContactDetails profile={profile.data!} />
            </Panel>
          </>
        )}
      </QueryState>
      <FormModal
        open={!!open}
        onClose={close}
        title={open?.business ? `Edit ${open.business.name}` : "Add a business"}
        text={
          open?.business
            ? "Customers and funders see these details."
            : "An officer checks each new business."
        }
      >
        {/* The list of communities must be there first, or the chosen one is lost. */}
        {open && locations.data && (
          <BusinessForm business={open.business} onClose={close} />
        )}
      </FormModal>
    </>
  );
}

function Business({
  business: b,
  onEdit,
}: {
  business: MyBusiness;
  onEdit: () => void;
}) {
  return (
    <>
      <BusinessNotice status={b.verification} />
      <article className={`${card} p-5`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">
              {b.name}
              <VerifiedBadge status={b.verification} />
            </h2>
            <p className="mt-1 text-muted">
              {joined(", ", b.category, placeOf(b))}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            aria-label={`Edit ${b.name}`}
            onClick={onEdit}
          >
            Edit
          </Button>
        </div>
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="grid gap-6">
            <Block title="About">
              {b.description ?? (
                <span className="text-muted">
                  Add a short description so customers know what you do.
                </span>
              )}
            </Block>
            <Block title="Products and services">
              <Chips
                items={b.products}
                empty="List what you sell so customers can find you."
              />
            </Block>
            <Block title="Funding interests">
              <Chips
                items={b.fundingInterests}
                empty="Say what you need money for."
              />
            </Block>
          </div>
          <div>
            <FactList
              facts={[
                [
                  "Years operating",
                  b.yearsOperating === null
                    ? "Not added"
                    : years(b.yearsOperating),
                ],
                ["Employees", b.employeeCount?.toString() ?? "Not added"],
                ["Messages received", String(b.enquiries)],
                ["Added", formatDate(b.registeredAt)],
                ["Public directory", b.isPublic ? "Shown" : "Hidden"],
              ]}
            />
            {b.isPublic && b.verification !== "REJECTED" && (
              <Link
                href={`/businesses/${b.id}`}
                className={`${textLink} mt-4 inline-block`}
              >
                See your public page
              </Link>
            )}
          </div>
        </div>
      </article>
    </>
  );
}

const Block = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section>
    <h3 className="font-semibold">{title}</h3>
    <div className="mt-1.5">{children}</div>
  </section>
);

const Chips = ({ items, empty }: { items: string[]; empty: string }) =>
  items.length ? (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  ) : (
    <p className="text-muted">{empty}</p>
  );

/** Without a business it adds a new one. */
function BusinessForm({
  business,
  onClose,
}: {
  business?: MyBusiness;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(businessSchema),
    defaultValues: businessDefaults(business),
  });
  const create = useCreateBusiness();
  const update = useUpdateBusiness();
  const renamed =
    business?.verification === "VERIFIED" &&
    watch("name").trim() !== business.name;
  const saved = (message: string) => ({
    onSuccess: () => {
      toast.success(message);
      onClose();
    },
  });
  return (
    <ModalForm
      submitLabel={business ? "Save changes" : "Add business"}
      pending={create.isPending || update.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit((v) =>
        business
          ? update.mutate({ id: business.id, ...v }, saved("Business saved."))
          : create.mutate(
              v,
              saved("Business added. An officer will check it."),
            ),
      )}
    >
      {renamed && (
        <p className="rounded border border-gold bg-[#fdf6e6] px-4 py-3 text-[15px] sm:col-span-2">
          A new name must be checked by an officer, so your verified badge goes
          away until then.
        </p>
      )}
      <BusinessFields register={register} errors={errors} />
    </ModalForm>
  );
}
