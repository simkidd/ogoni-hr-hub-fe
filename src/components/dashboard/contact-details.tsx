"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { phoneNumber } from "@/components/onboarding/fields";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import { useSavePersonal } from "@/hooks/mutations/use-save-profile";
import type { MyProfile } from "@/interfaces/profile.interface";
import { card } from "./parts";

const schema = z.object({ phone: phoneNumber });

/** The phone number can change. The email is the login, so it stays. */
export function ContactDetails({ profile }: { profile: MyProfile }) {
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
        </dl>
        <Button
          type="button"
          variant="outline"
          onClick={() => setEditing(true)}
        >
          Change phone
        </Button>
      </div>
      <p className="mt-4 text-sm text-muted">
        These are never shown on public pages.
      </p>
      <FormModal
        open={editing}
        onClose={close}
        title="Change phone"
        text="We use this number to reach you."
      >
        <PhoneForm phone={profile.phone} onClose={close} />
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
