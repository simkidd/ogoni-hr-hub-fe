"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { commaList } from "@/components/onboarding/fields";
import { Field, Select, TextArea } from "@/components/ui/field";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import { usePostJob } from "@/hooks/mutations/use-hiring-actions";
import { useJobFilterOptions } from "@/hooks/queries/use-jobs";
import { jobTypes } from "@/lib/format";
import type { JobType, MyJob } from "@/interfaces/job.interface";

/** What the form is open for. Without a job it posts a new one. */
export interface JobEdit {
  job?: MyJob;
  /** Opens a job again that has passed its last day. */
  reopen?: boolean;
}

const text = (max: number, message: string) =>
  z.string().trim().min(1, message).max(max, `Use ${max} characters or less.`);
const naira = z
  .string()
  .transform((s) => s.replace(/[\s,₦]/g, ""))
  .transform((s) => (s ? Number(s) : null))
  .refine(
    (n) => n === null || (Number.isInteger(n) && n >= 0 && n <= 1_000_000_000),
    "Enter whole naira, or leave it empty.",
  );
const dayOf = (iso?: string | null) => iso?.slice(0, 10) ?? "";

const schemaFor = ({ job, reopen }: JobEdit) =>
  z
    .object({
      title: text(120, "Enter the job title."),
      category: text(60, "Enter the kind of work."),
      type: z.enum(Object.keys(jobTypes) as [JobType, ...JobType[]]),
      location: text(120, "Enter where the work is."),
      openings: z
        .string()
        .trim()
        .regex(/^\d+$/, "Use a whole number.")
        .transform(Number)
        .refine((n) => n >= 1 && n <= 1000, "Use a number from 1 to 1000."),
      closesAt: z.string(),
      payMin: naira,
      payMax: naira,
      payPeriod: z.enum(["", "MONTH", "DAY", "PROJECT"]),
      skills: commaList(15, 40),
      description: text(5000, "Say what the work is."),
      requirements: z.string().trim().max(3000, "Use 3000 characters or less."),
      status: z.enum(["DRAFT", "OPEN"]),
    })
    .refine((v) => !v.payMin || !v.payMax || v.payMax >= v.payMin, {
      path: ["payMax"],
      message: "This must not be less than the lowest pay.",
    })
    .refine(
      (v) => {
        // An old date may stay on a job that is only being corrected.
        const kept =
          !reopen &&
          !!job &&
          job.status !== "DRAFT" &&
          v.closesAt === dayOf(job.closesAt);
        const today = new Date().toISOString().slice(0, 10);
        return !v.closesAt || kept || v.closesAt >= today;
      },
      { path: ["closesAt"], message: "Choose today or a later day." },
    );

type Values = z.input<ReturnType<typeof schemaFor>>;

export function JobFormModal({
  edit,
  onClose,
  place,
}: {
  edit: JobEdit | null;
  onClose: () => void;
  /** Where the company is, to start a new job with. */
  place?: string;
}) {
  return (
    <FormModal
      open={!!edit}
      onClose={onClose}
      title={
        edit?.reopen
          ? `Open ${edit.job?.title} again`
          : edit?.job
            ? `Edit ${edit.job.title}`
            : "Post a job"
      }
      text={
        edit?.reopen
          ? "Its last day has passed. Choose a new one, or leave it empty."
          : "People see this on the jobs page. Never ask them to pay."
      }
    >
      {edit && <JobForm edit={edit} place={place} onClose={onClose} />}
    </FormModal>
  );
}

function JobForm({
  edit,
  place = "",
  onClose,
}: {
  edit: JobEdit;
  place?: string;
  onClose: () => void;
}) {
  const { job, reopen } = edit;
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schemaFor(edit)),
    defaultValues: {
      title: job?.title ?? "",
      category: job?.category ?? "",
      type: job?.type ?? "FULL_TIME",
      location: job?.location ?? place,
      openings: job?.openings.toString() ?? "1",
      closesAt: reopen ? "" : dayOf(job?.closesAt),
      payMin: job?.payMin?.toString() ?? "",
      payMax: job?.payMax?.toString() ?? "",
      payPeriod: job?.payPeriod ?? "",
      skills: job?.skills.join(", ") ?? "",
      description: job?.description ?? "",
      requirements: job?.requirements ?? "",
      status: "OPEN",
    } satisfies Values as Values,
  });
  const categories = useJobFilterOptions().data?.categories ?? [];
  const save = usePostJob();
  // Only these can go on the jobs page. A job that is there already stays as it is.
  const choosing = !job || job.status === "DRAFT";
  const posting = reopen || (choosing && watch("status") === "OPEN");
  return (
    <ModalForm
      submitLabel={
        reopen
          ? "Open again"
          : posting
            ? "Post job"
            : choosing
              ? "Save draft"
              : "Save changes"
      }
      pending={save.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit(({ status, closesAt, payPeriod, ...v }) =>
        save.mutate(
          {
            id: job?.id,
            ...v,
            payPeriod: payPeriod || null,
            // The last day counts until midnight in Nigeria.
            closesAt: closesAt ? `${closesAt}T22:59:59.000Z` : null,
            requirements: v.requirements || null,
            ...((choosing || reopen) && { status }),
          },
          {
            onSuccess: () => {
              toast.success(
                posting
                  ? `${v.title} is on the jobs page.`
                  : choosing
                    ? "Draft saved. Only you can see it."
                    : "Job saved.",
              );
              onClose();
            },
          },
        ),
      )}
    >
      <Field
        label="Job title"
        placeholder="Site electrician"
        error={errors.title?.message}
        {...register("title")}
      />
      <Field
        label="Kind of work"
        placeholder="Skilled trades"
        list="job-categories"
        error={errors.category?.message}
        {...register("category")}
      />
      <datalist id="job-categories">
        {categories.map(({ name }) => (
          <option key={name} value={name} />
        ))}
      </datalist>
      <Select label="Type" {...register("type")}>
        {Object.entries(jobTypes).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      <Field
        label="Place"
        placeholder="Onne"
        error={errors.location?.message}
        {...register("location")}
      />
      <Field
        label="People needed"
        inputMode="numeric"
        error={errors.openings?.message}
        {...register("openings")}
      />
      <Field
        label="Last day to apply (empty: until filled)"
        type="date"
        error={errors.closesAt?.message}
        {...register("closesAt")}
      />
      <Field
        label="Lowest pay (₦, optional)"
        inputMode="numeric"
        error={errors.payMin?.message}
        {...register("payMin")}
      />
      <Field
        label="Highest pay (₦, optional)"
        inputMode="numeric"
        error={errors.payMax?.message}
        {...register("payMax")}
      />
      <Select label="Paid per" {...register("payPeriod")}>
        <option value="">Not said</option>
        <option value="MONTH">Month</option>
        <option value="DAY">Day</option>
        <option value="PROJECT">Project</option>
      </Select>
      <Field
        label="Skills, separated by commas"
        placeholder="House wiring, Site safety"
        error={errors.skills?.message}
        {...register("skills")}
      />
      <div className="grid gap-4.5 sm:col-span-2">
        <TextArea
          label="The work"
          placeholder="What the person will do, and when they start."
          error={errors.description?.message}
          {...register("description")}
        />
        <TextArea
          label="Requirements (optional)"
          error={errors.requirements?.message}
          {...register("requirements")}
        />
        {choosing && (
          <Select label="When to show it" {...register("status")}>
            <option value="OPEN">Post it now</option>
            <option value="DRAFT">Keep it as a draft</option>
          </Select>
        )}
      </div>
    </ModalForm>
  );
}
