"use client";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { z } from "zod";
import { Field, Select, TextArea } from "@/components/ui/field";
import { availabilities, jobTypes } from "@/lib/format";
import type { JobType } from "@/interfaces/job.interface";
import type { MyProfile } from "@/interfaces/profile.interface";
import type { Availability } from "@/interfaces/talent.interface";
import { commaList, wholeNumber } from "./fields";

const text = (max: number) =>
  z.string().trim().max(max, `Keep this under ${max} characters.`);

export const workSchema = z.object({
  occupation: text(80).min(1, "Enter your occupation."),
  skills: commaList(15, 40),
  yearsExperience: wholeNumber(70),
  education: text(200),
  certification: text(200),
  workHistory: text(3000),
  bio: text(1000),
  employmentPreference: z
    .string()
    .transform((s) => (s || null) as JobType | null),
  availability: z.enum(
    Object.keys(availabilities) as [Availability, ...Availability[]],
  ),
  isPublic: z.boolean(),
});
export type WorkValues = z.input<typeof workSchema>;

export const workDefaults = ({ work, skills }: MyProfile): WorkValues => ({
  occupation: work?.occupation ?? "",
  skills: skills.join(", "),
  yearsExperience: work?.yearsExperience?.toString() ?? "",
  education: work?.education ?? "",
  certification: work?.certification ?? "",
  workHistory: work?.workHistory ?? "",
  bio: work?.bio ?? "",
  employmentPreference: work?.employmentPreference ?? "",
  availability: work?.availability ?? "AVAILABLE",
  isPublic: work?.isPublic ?? true,
});

const examples = {
  office: ["Accountant", "Payroll, audit", "BSc Accounting", "ICAN"],
  trade: [
    "Welder",
    "Pipe welding, fabrication",
    "Technical college",
    "Trade Test Grade 1",
  ],
};

/** The same fields for the onboarding step and for editing later. `kind` picks the examples. */
export function WorkFields({
  register,
  errors,
  kind = "office",
}: {
  register: UseFormRegister<WorkValues>;
  errors: FieldErrors<WorkValues>;
  kind?: keyof typeof examples;
}) {
  const [occupation, skills, education, certification] = examples[kind];
  return (
    <>
      <Field
        label="Occupation"
        placeholder={occupation}
        error={errors.occupation?.message}
        {...register("occupation")}
      />
      <Field
        label="Skills, separated by commas"
        placeholder={skills}
        error={errors.skills?.message}
        {...register("skills")}
      />
      <Field
        label="Years of experience"
        inputMode="numeric"
        error={errors.yearsExperience?.message}
        {...register("yearsExperience")}
      />
      <Field
        label="Education"
        placeholder={education}
        error={errors.education?.message}
        {...register("education")}
      />
      <Field
        label="Certifications"
        placeholder={certification}
        error={errors.certification?.message}
        {...register("certification")}
      />
      <Select
        label="Employment preference"
        {...register("employmentPreference")}
      >
        <option value="">Any</option>
        {Object.entries(jobTypes).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      <Select label="Availability" {...register("availability")}>
        {Object.entries(availabilities).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      <div className="grid gap-5 sm:col-span-2">
        <TextArea
          label="About you"
          error={errors.bio?.message}
          {...register("bio")}
        />
        <TextArea
          label="Work history"
          error={errors.workHistory?.message}
          {...register("workHistory")}
        />
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-0.5 size-5 accent-forest"
            {...register("isPublic")}
          />
          Show my profile in the public talent directory. Only my first name and
          an initial are shown.
        </label>
      </div>
    </>
  );
}
