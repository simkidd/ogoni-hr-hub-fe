"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { CommunitySelect } from "@/components/onboarding/community-select";
import { phoneNumber } from "@/components/onboarding/fields";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import { useSavePersonal } from "@/hooks/mutations/use-save-profile";
import { useLocations } from "@/hooks/queries/use-locations";
import { placeOf } from "@/lib/format";
import type { MyProfile } from "@/interfaces/profile.interface";
import { card } from "./parts";

const schema = z.object({ phone: phoneNumber });
const withPlace = schema.extend({
  communityId: z.string().min(1, "Choose your community."),
});

/** The email is the login, so it stays. `withCommunity` is for people without a business, which has its own place. */
export function ContactDetails({
  profile,
  withCommunity = false,
}: {
  profile: MyProfile;
  withCommunity?: boolean;
}) {
  const locations = useLocations();
  const label = withCommunity ? "Change details" : "Change phone";
  const [editing, setEditing] = useState(false);
  const close = () => setEditing(false);
  return (
    <div className={`${card} p-5`}>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <dl className="grid gap-x-12 gap-y-3 sm:grid-flow-col">
          <div>
            <dt className="text-sm text-muted">Phone</dt>
            <dd className="font-semibold">{profile.phone}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Email</dt>
            <dd className="font-semibold break-all">{profile.email}</dd>
          </div>
          {withCommunity && (
            <div>
              <dt className="text-sm text-muted">Community</dt>
              <dd className="font-semibold">
                {placeOf(profile) || "Not added"}
              </dd>
            </div>
          )}
        </dl>
        <Button
          type="button"
          variant="outline"
          onClick={() => setEditing(true)}
        >
          {label}
        </Button>
      </div>
      <p className="mt-4 text-sm text-muted">
        Your phone number and email are never shown on public pages.
      </p>
      <FormModal
        open={editing}
        onClose={close}
        title={label}
        text="We use this number to reach you."
      >
        {!withCommunity ? (
          <PhoneForm phone={profile.phone} onClose={close} />
        ) : (
          // The list of communities must be there first, or the chosen one is lost.
          locations.data && <DetailsForm profile={profile} onClose={close} />
        )}
      </FormModal>
    </div>
  );
}

function PhoneForm({ phone, onClose }: { phone: string; onClose: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { phone } });
  const save = useSavePersonal();
  return (
    <ModalForm
      submitLabel="Save number"
      pending={save.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit((v) =>
        save.mutate(v, {
          onSuccess: () => {
            toast.success("Phone number saved.");
            onClose();
          },
        }),
      )}
    >
      <Field
        label="Phone number"
        type="tel"
        autoComplete="tel"
        error={errors.phone?.message}
        {...register("phone")}
      />
    </ModalForm>
  );
}

function DetailsForm({
  profile,
  onClose,
}: {
  profile: MyProfile;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(withPlace),
    defaultValues: {
      phone: profile.phone,
      communityId: profile.communityId ?? "",
    },
  });
  const save = useSavePersonal();
  return (
    <ModalForm
      submitLabel="Save details"
      pending={save.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit((v) =>
        save.mutate(v, {
          onSuccess: () => {
            toast.success("Contact details saved.");
            onClose();
          },
        }),
      )}
    >
      <Field
        label="Phone number"
        type="tel"
        autoComplete="tel"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <CommunitySelect
        label="Community"
        error={errors.communityId?.message}
        {...register("communityId")}
      />
    </ModalForm>
  );
}
