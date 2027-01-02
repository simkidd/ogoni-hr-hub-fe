"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, Select } from "@/components/ui/field";
import { useInviteStaff } from "@/hooks/mutations/use-invitation-actions";
import { useRegistrationCentres } from "@/hooks/queries/use-centres";
import { staffLabels } from "@/lib/roles";
import type { StaffRole } from "@/interfaces/directory.interface";
import { PanelForm, PanelHead } from "@/components/dashboard/record-parts";
import { InvitationLink } from "./invitation-link";

const jobs: Record<StaffRole, string> = {
  REGISTRATION_OFFICER: "Registers people and businesses at a centre.",
  VERIFICATION_OFFICER: "Checks people, businesses and employers.",
  FUNDING_REVIEWER: "Reviews and decides on funding applications.",
  ADMIN: "Can open and change everything, including other staff.",
};

const schema = z.object({
  email: z.email("Enter a valid email address."),
  role: z.enum(Object.keys(jobs) as StaffRole[]),
  centreId: z.string(),
});

export function InviteStaff({ onClose }: { onClose: () => void }) {
  const centres = useRegistrationCentres().data ?? [];
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      role: "REGISTRATION_OFFICER" as StaffRole,
      centreId: "",
    },
  });
  const role = useWatch({ control, name: "role" });
  const invite = useInviteStaff();

  const sent = invite.data;
  if (sent?.token)
    return (
      <InvitationLink email={sent.email} token={sent.token} onClose={onClose} />
    );
  return (
    <>
      <PanelHead
        title="Invite staff"
        text="They get an email with a link to create their account."
        onClose={onClose}
      />
      <PanelForm
        onSubmit={handleSubmit(({ centreId, ...v }) =>
          invite.mutate(
            {
              ...v,
              ...(v.role === "REGISTRATION_OFFICER" &&
                centreId && { centreId }),
            },
            {
              onSuccess: ({ email, token }) => {
                if (token) return; // the link is shown instead
                toast.success(`Invitation sent to ${email}.`);
                onClose();
              },
            },
          ),
        )}
        buttons={<Button pending={invite.isPending}>Send invitation</Button>}
      >
        <Field
          label="Email"
          type="email"
          autoComplete="off"
          error={errors.email?.message}
          {...register("email")}
        />
        <div>
          <Select label="Role" {...register("role")}>
            {(Object.keys(jobs) as StaffRole[]).map((value) => (
              <option key={value} value={value}>
                {staffLabels[value]}
              </option>
            ))}
          </Select>
          <p className="mt-1.5 text-sm text-muted">{jobs[role]}</p>
        </div>
        {role === "REGISTRATION_OFFICER" && (
          <Select label="Centre" {...register("centreId")}>
            <option value="">Choose later</option>
            {centres.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </Select>
        )}
      </PanelForm>
    </>
  );
}
