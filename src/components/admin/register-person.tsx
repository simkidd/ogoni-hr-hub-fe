"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { CommunitySelect } from "@/components/onboarding/community-select";
import { phoneNumber } from "@/components/onboarding/fields";
import { Field, Select } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { QueryState } from "@/components/ui/query-state";
import { DetailsSkeleton } from "@/components/ui/skeleton";
import { useRegisterPerson } from "@/hooks/mutations/use-directory-actions";
import { useRegistrationCentres } from "@/hooks/queries/use-centres";
import { useLocations } from "@/hooks/queries/use-locations";
import { accountTypes } from "@/lib/api/auth.api";
import { memberLabels } from "@/lib/roles";
import type { Centre } from "@/interfaces/location.interface";
import { FormModal, ModalForm } from "@/components/ui/form-modal";

const schema = z.object({
  accountType: z.enum(accountTypes),
  centreId: z.string().min(1, "Choose a centre."),
  fullName: z.string().trim().min(2, "Enter the full name.").max(120),
  communityId: z.string().min(1, "Choose a community."),
  phone: phoneNumber,
  email: z.email("Enter a valid email address."),
  password: z.string().min(10, "Use at least 10 characters.").max(128),
});

export const noCentre =
  "You are not assigned to a centre yet. Ask an administrator to add you to one.";

export function RegisterPersonModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <FormModal
      open={open}
      onClose={onClose}
      title="Register a person"
      text="They can log in straight away. An officer checks their details."
    >
      <Content onClose={onClose} />
    </FormModal>
  );
}

function Content({ onClose }: { onClose: () => void }) {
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
    <Form centres={centres.data} onClose={onClose} />
  ) : (
    <p className="px-5 py-6 text-muted sm:px-6">{noCentre}</p>
  );
}

function Form({
  centres,
  onClose,
}: {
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
      accountType: "ARTISAN" as const,
      centreId: centres.length === 1 ? centres[0].id : "",
      fullName: "",
      communityId: "",
      phone: "",
      email: "",
      password: "",
    } as z.input<typeof schema>,
  });
  const save = useRegisterPerson();
  return (
    <ModalForm
      submitLabel="Register"
      pending={save.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit((v) =>
        save.mutate(v, {
          onSuccess: () => {
            toast.success(`${v.fullName} is registered.`);
            onClose();
          },
        }),
      )}
    >
      <Select label="Joining as" {...register("accountType")}>
        {accountTypes.map((type) => (
          <option key={type} value={type}>
            {memberLabels[type]}
          </option>
        ))}
      </Select>
      <CentreSelect
        centres={centres}
        error={errors.centreId?.message}
        {...register("centreId")}
      />
      <Field
        label="Full name"
        autoComplete="off"
        error={errors.fullName?.message}
        {...register("fullName")}
      />
      <CommunitySelect
        label="Community"
        error={errors.communityId?.message}
        {...register("communityId")}
      />
      <Field
        label="Phone"
        type="tel"
        autoComplete="off"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Field
        label="Email"
        type="email"
        autoComplete="off"
        error={errors.email?.message}
        {...register("email")}
      />
      <PasswordField
        label="Password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />
      <p className="self-center text-sm text-muted">
        Let the person type their own password. Do not choose one for them.
      </p>
    </ModalForm>
  );
}

export const CentreSelect = ({
  centres,
  ...props
}: Omit<React.ComponentProps<typeof Select>, "label" | "children"> & {
  centres: Centre[];
}) => (
  <Select label="Centre" {...props}>
    <option value="">Choose a centre</option>
    {centres.map(({ id, name }) => (
      <option key={id} value={id}>
        {name}
      </option>
    ))}
  </Select>
);
