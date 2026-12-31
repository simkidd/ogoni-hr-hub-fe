"use client";
import type { UseMutationResult } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { TextArea } from "@/components/ui/field";
import { ModalForm } from "@/components/ui/form-modal";
import type { TrainingApplication } from "@/interfaces/training.interface";
import type { Tone } from "./parts";

/** Applications for training and scholarships go through the same steps. */
export const opportunityStatuses: Record<
  TrainingApplication["status"],
  [label: string, tone: Tone]
> = {
  SUBMITTED: ["Applied", "plain"],
  SHORTLISTED: ["Shortlisted", "now"],
  ACCEPTED: ["You have a place", "done"],
  REJECTED: ["Not selected", "bad"],
  WITHDRAWN: ["Withdrawn", "plain"],
};

export const canWithdraw = ({ status }: Pick<TrainingApplication, "status">) =>
  status === "SUBMITTED" || status === "SHORTLISTED";

/** Applies for one course or scholarship, in a modal. */
export function StatementForm({
  id,
  label,
  apply,
  onClose,
}: {
  id: string;
  label: string;
  apply: UseMutationResult<unknown, Error, { id: string; statement: string }>;
  onClose: () => void;
}) {
  const { register, handleSubmit } = useForm({
    defaultValues: { statement: "" },
  });
  return (
    <ModalForm
      submitLabel="Send application"
      pending={apply.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit(({ statement }) =>
        apply.mutate(
          { id, statement: statement.trim() },
          {
            onSuccess: () => {
              toast.success("Application sent.");
              onClose();
            },
          },
        ),
      )}
    >
      <div className="sm:col-span-2">
        <TextArea label={label} maxLength={2000} {...register("statement")} />
      </div>
    </ModalForm>
  );
}
