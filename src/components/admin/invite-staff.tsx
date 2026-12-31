"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, Select } from "@/components/ui/field";
import { MODAL_TOASTER } from "@/components/ui/toaster";
import { useInviteStaff } from "@/hooks/mutations/use-invitation-actions";
import { useRegistrationCentres } from "@/hooks/queries/use-centres";
import { STAFF_JOIN, staffLabels } from "@/lib/roles";
import type { StaffRole } from "@/interfaces/directory.interface";
import {
  PanelBody,
  PanelForm,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";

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
  const [link, setLink] = useState("");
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

  if (link)
    return (
      <>
        <PanelHead
          title="Send this link"
          text={`Only for ${invite.data?.email}`}
          onClose={onClose}
        />
        <PanelBody>
          <Part>
            <p>
              The app does not send emails yet, so send the link yourself. It
              works once, for 7 days, and is not shown again.
            </p>
            <div className="mt-4 grid gap-4">
              <Field
                label="Link"
                value={link}
                readOnly
                onFocus={(e) => e.target.select()}
              />
              <Button
                type="button"
                onClick={() =>
                  navigator.clipboard.writeText(link).then(
                    () =>
                      toast.success("Link copied.", {
                        toasterId: MODAL_TOASTER,
                      }),
                    () =>
                      toast.error("Could not copy. Select the link instead.", {
                        toasterId: MODAL_TOASTER,
                      }),
                  )
                }
              >
                Copy link
              </Button>
            </div>
          </Part>
        </PanelBody>
      </>
    );
  return (
    <>
      <PanelHead
        title="Invite staff"
        text="They choose their own password."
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
              onSuccess: ({ token }) =>
                setLink(
                  `${window.location.origin}${STAFF_JOIN}?token=${encodeURIComponent(token)}`,
                ),
            },
          ),
        )}
        buttons={<Button pending={invite.isPending}>Make the link</Button>}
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
