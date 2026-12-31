"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ComponentProps } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import {
  workDefaults,
  WorkFields,
  workSchema,
  type WorkValues,
} from "@/components/onboarding/work-fields";
import { ModalForm } from "@/components/ui/form-modal";
import { useSaveWork } from "@/hooks/mutations/use-save-profile";
import type { MyProfile } from "@/interfaces/profile.interface";

/** Changes the work part of a profile, in a modal. */
export function EditWorkForm({
  profile,
  kind,
  savedText,
  onClose,
}: {
  profile: MyProfile;
  kind: ComponentProps<typeof WorkFields>["kind"];
  savedText: string;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<WorkValues, unknown, z.output<typeof workSchema>>({
    resolver: zodResolver(workSchema),
    defaultValues: workDefaults(profile),
  });
  const save = useSaveWork();
  const { work } = profile;
  const recheck =
    profile.verification === "VERIFIED" &&
    (watch("occupation").trim() !== (work?.occupation ?? "") ||
      watch("certification").trim() !== (work?.certification ?? ""));
  return (
    <ModalForm
      submitLabel="Save changes"
      pending={save.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit((v) =>
        save.mutate(v, {
          onSuccess: () => {
            toast.success(savedText);
            onClose();
          },
        }),
      )}
    >
      {recheck && (
        <p className="rounded border border-gold bg-[#fdf6e6] px-4 py-3 text-[15px] sm:col-span-2">
          An officer must check a new occupation or certificate, so your
          verified badge goes away until then.
        </p>
      )}
      <WorkFields register={register} errors={errors} kind={kind} />
    </ModalForm>
  );
}
