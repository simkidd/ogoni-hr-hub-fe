"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, type UseFormRegister } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  businessDefaults,
  BusinessFields,
  businessSchema,
  type BusinessValues,
} from "@/components/business/business-fields";
import { Field, Select } from "@/components/ui/field";
import { QueryState } from "@/components/ui/query-state";
import { DetailsSkeleton } from "@/components/ui/skeleton";
import { useDebounce } from "@/hooks/use-debounce";
import { useRegisterBusiness } from "@/hooks/mutations/use-directory-actions";
import { useRegistrationCentres } from "@/hooks/queries/use-centres";
import { usePeople } from "@/hooks/queries/use-directory";
import { useLocations } from "@/hooks/queries/use-locations";
import { joined, placeOf } from "@/lib/format";
import type { Centre } from "@/interfaces/location.interface";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import { CentreSelect, noCentre } from "./register-person";

const schema = businessSchema.extend({
  ownerId: z.string().min(1, "Choose the owner."),
  centreId: z.string().min(1, "Choose a centre."),
});
export type Owner = { id: string; fullName: string };

/** `owner` comes from the list of people. Without it, the officer looks the owner up here. */
export function RegisterBusinessModal({
  open,
  owner,
  onClose,
}: {
  open: boolean;
  owner?: Owner;
  onClose: () => void;
}) {
  return (
    <FormModal
      open={open}
      onClose={onClose}
      title="Register a business"
      text="The owner needs an entrepreneur account first. An officer checks each new business."
    >
      <Content owner={owner} onClose={onClose} />
    </FormModal>
  );
}

function Content({ owner, onClose }: { owner?: Owner; onClose: () => void }) {
  const centres = useRegistrationCentres();
  const locations = useLocations();
  if (!centres.data || !locations.data)
    return (
      <div className="px-5 py-5 sm:px-6">
        <QueryState
          queries={[centres, locations]}
          skeleton={<DetailsSkeleton />}
        >
          {() => null}
        </QueryState>
      </div>
    );
  return centres.data.length ? (
    <Form owner={owner} centres={centres.data} onClose={onClose} />
  ) : (
    <p className="px-5 py-6 text-muted sm:px-6">{noCentre}</p>
  );
}

function Form({
  owner,
  centres,
  onClose,
}: {
  owner?: Owner;
  centres: Centre[];
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      ...businessDefaults(),
      ownerId: owner?.id ?? "",
      centreId: centres.length === 1 ? centres[0].id : "",
    },
  });
  const save = useRegisterBusiness();
  return (
    <ModalForm
      submitLabel="Register"
      pending={save.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit((v) =>
        save.mutate(v, {
          onSuccess: () => {
            toast.success(`${v.name} is registered.`);
            onClose();
          },
        }),
      )}
    >
      {owner ? (
        <Field label="Owner" value={owner.fullName} readOnly />
      ) : (
        <OwnerSelect error={errors.ownerId?.message} {...register("ownerId")} />
      )}
      <CentreSelect
        centres={centres}
        error={errors.centreId?.message}
        {...register("centreId")}
      />
      {/* These fields are a part of this form's fields. */}
      <BusinessFields
        register={register as unknown as UseFormRegister<BusinessValues>}
        errors={errors}
      />
    </ModalForm>
  );
}

function OwnerSelect(
  props: Omit<React.ComponentProps<typeof Select>, "label" | "children">,
) {
  const [q, setQ] = useState("");
  const { data } = usePeople({
    q: useDebounce(q.trim()),
    role: "ENTREPRENEUR",
    lga: "",
    verification: "",
    page: 1,
    limit: 50,
  });
  const owners = data?.items ?? [];
  return (
    <div className="grid gap-2.5">
      <Field
        label="Find the owner"
        type="search"
        placeholder="Name, phone or email"
        maxLength={100}
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <Select label="Owner" {...props}>
        <option value="">
          {data && !owners.length ? "Nobody matches" : "Choose the owner"}
        </option>
        {owners.map((p) => (
          <option key={p.id} value={p.id}>
            {joined(", ", p.fullName, placeOf(p))}
          </option>
        ))}
      </Select>
    </div>
  );
}
