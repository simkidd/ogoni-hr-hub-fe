"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { phoneNumber } from "@/components/onboarding/fields";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { useSavePersonal } from "@/hooks/mutations/use-save-profile";
import type { MyProfile } from "@/interfaces/profile.interface";
import { card } from "./parts";

const schema = z.object({ phone: phoneNumber });

/** The phone number can change. The email is the login, so it stays. */
export function ContactDetails({ profile }: { profile: MyProfile }) {
  const [editing, setEditing] = useState(false);
  return (
    <div className={`${card} p-5 sm:p-7`}>
      {editing ? (
        <PhoneForm phone={profile.phone} onDone={() => setEditing(false)} />
      ) : (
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
      )}
      <p className="mt-4 text-sm text-muted">
        These are never shown on public pages.
      </p>
    </div>
  );
}

function PhoneForm({ phone, onDone }: { phone: string; onDone: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { phone } });
  const save = useSavePersonal();
  return (
    <form
      noValidate
      className="grid max-w-md gap-4"
      onSubmit={handleSubmit((v) =>
        save.mutate(v, {
          onSuccess: () => {
            toast.success("Phone number saved.");
            onDone();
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
      <div className="flex flex-wrap gap-3">
        <Button pending={save.isPending}>
          {save.isPending ? "Saving…" : "Save number"}
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={save.isPending}
          onClick={onDone}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
