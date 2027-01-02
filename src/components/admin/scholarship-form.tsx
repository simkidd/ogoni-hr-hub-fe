"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { PanelForm, PanelHead } from "@/components/dashboard/record-parts";
import { Button } from "@/components/ui/button";
import { Field, Select, TextArea } from "@/components/ui/field";
import { useSaveScholarship } from "@/hooks/mutations/use-manage-opportunities";
import type { ManagedScholarship } from "@/interfaces/opportunity.interface";
import { lastDay, optionalNumber, text } from "./form-rules";
import { choices, programmeStates } from "./tags";

const schema = z.object({
  name: text(120, "Enter the name."),
  sponsor: text(120, "Enter who pays for it."),
  status: z.enum(["DRAFT", "OPEN", "PAUSED", "CLOSED"]),
  amount: optionalNumber(
    1_000_000_000,
    "Enter whole naira, up to 1,000,000,000.",
  ),
  closesAt: lastDay,
  description: text(3000, "Say what it pays for."),
  eligibility: text(2000, "Say who can apply."),
});

/** Adds a scholarship, or changes the one it is given. */
export function ScholarshipForm({
  scholarship,
  onClose,
}: {
  scholarship: ManagedScholarship | null;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: scholarship?.name ?? "",
      sponsor: scholarship?.sponsor ?? "",
      status: scholarship?.status ?? "DRAFT",
      amount: scholarship?.amount?.toString() ?? "",
      closesAt: scholarship?.closesAt?.slice(0, 10) ?? "",
      description: scholarship?.description ?? "",
      eligibility: scholarship?.eligibility ?? "",
    },
  });
  const save = useSaveScholarship();
  return (
    <>
      <PanelHead
        title={scholarship ? "Edit scholarship" : "Add a scholarship"}
        text={
          scholarship?.name ??
          "Only staff see a draft. Open it when it is ready."
        }
        onClose={onClose}
      />
      <PanelForm
        onSubmit={handleSubmit((v) =>
          save.mutate(
            { id: scholarship?.id, ...v },
            {
              onSuccess: () => {
                toast.success(`${v.name} is saved.`);
                onClose();
              },
            },
          ),
        )}
        buttons={<Button pending={save.isPending}>Save</Button>}
      >
        <Field
          label="Name"
          error={errors.name?.message}
          {...register("name")}
        />
        <Field
          label="Sponsor"
          error={errors.sponsor?.message}
          {...register("sponsor")}
        />
        <div className="grid grid-cols-2 items-start gap-4">
          <Field
            label="Amount in ₦ (optional)"
            inputMode="numeric"
            error={errors.amount?.message}
            {...register("amount")}
          />
          <Field
            label="Last day (optional)"
            type="date"
            {...register("closesAt")}
          />
          <Select label="Status" {...register("status")}>
            {choices(programmeStates).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </div>
        <TextArea
          label="What it pays for"
          error={errors.description?.message}
          {...register("description")}
        />
        <TextArea
          label="Who can apply"
          error={errors.eligibility?.message}
          {...register("eligibility")}
        />
      </PanelForm>
    </>
  );
}
