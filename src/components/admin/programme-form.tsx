"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, Select, TextArea } from "@/components/ui/field";
import { useSaveProgramme } from "@/hooks/mutations/use-save-programme";
import { documentTypes, fundingTypes } from "@/lib/format";
import type { DocumentType } from "@/interfaces/document.interface";
import type { ManagedProgramme } from "@/interfaces/funding.interface";
import { PanelForm, PanelHead } from "@/components/dashboard/record-parts";
import { choices, programmeStates } from "./tags";

const text = (max: number, message: string) =>
  z.string().trim().min(1, message).max(max, `Use ${max} characters or less.`);

const schema = z.object({
  name: text(120, "Enter the name."),
  sponsor: text(120, "Enter who pays for it."),
  type: z.enum(["GRANT", "LOAN"]),
  status: z.enum(["DRAFT", "OPEN", "PAUSED", "CLOSED"]),
  maxAmount: z
    .string()
    .transform((s) => Number(s.replace(/[\s,₦]/g, "")))
    .refine(
      (n) => Number.isInteger(n) && n >= 1 && n <= 1_000_000_000,
      "Enter whole naira, up to 1,000,000,000.",
    ),
  // The last day counts until midnight in Nigeria.
  closesAt: z
    .string()
    .transform((day) => (day ? `${day}T22:59:59.000Z` : null)),
  supports: text(2000, "Say what the money can be used for."),
  eligibility: text(2000, "Say who can apply."),
  requiredDocuments: z.array(
    z.enum(Object.keys(documentTypes) as DocumentType[]),
  ),
});

/** Adds a programme, or changes the one it is given. */
export function ProgrammeForm({
  programme,
  onClose,
}: {
  programme: ManagedProgramme | null;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: programme?.name ?? "",
      sponsor: programme?.sponsor ?? "",
      type: programme?.type ?? "GRANT",
      status: programme?.status ?? "DRAFT",
      maxAmount: programme?.maxAmount.toString() ?? "",
      closesAt: programme?.closesAt?.slice(0, 10) ?? "",
      supports: programme?.supports ?? "",
      eligibility: programme?.eligibility ?? "",
      requiredDocuments: programme?.requiredDocuments ?? [],
    },
  });
  const save = useSaveProgramme();
  return (
    <>
      <PanelHead
        title={programme ? "Edit programme" : "Add a programme"}
        text={
          programme?.name ?? "Only staff see a draft. Open it when it is ready."
        }
        onClose={onClose}
      />
      <PanelForm
        onSubmit={handleSubmit((v) =>
          save.mutate(
            { id: programme?.id, ...v },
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
          <Select label="Type" {...register("type")}>
            {Object.entries(fundingTypes).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
          <Select label="Status" {...register("status")}>
            {choices(programmeStates).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
          <Field
            label="Most a person can get (₦)"
            inputMode="numeric"
            error={errors.maxAmount?.message}
            {...register("maxAmount")}
          />
          <Field
            label="Last day (empty: all year)"
            type="date"
            {...register("closesAt")}
          />
        </div>
        <TextArea
          label="What it supports"
          error={errors.supports?.message}
          {...register("supports")}
        />
        <TextArea
          label="Who can apply"
          error={errors.eligibility?.message}
          {...register("eligibility")}
        />
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">
            Documents to send
          </legend>
          <div className="grid grid-cols-2 gap-x-4">
            {Object.entries(documentTypes).map(([value, label]) => (
              <label
                key={value}
                className="flex min-h-10 items-center gap-2.5 text-[15px]"
              >
                <input
                  type="checkbox"
                  value={value}
                  className="size-5 shrink-0 accent-forest"
                  {...register("requiredDocuments")}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </PanelForm>
    </>
  );
}
