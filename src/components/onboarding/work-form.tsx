"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { ButtonLink } from "@/components/ui/button";
import { Field, Select, TextArea } from "@/components/ui/field";
import { QueryState } from "@/components/ui/query-state";
import { useSaveWork } from "@/hooks/mutations/use-save-profile";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useProfile } from "@/hooks/queries/use-profile";
import { availabilities, jobTypes } from "@/lib/format";
import { homeForRoles } from "@/lib/roles";
import type { JobType } from "@/interfaces/job.interface";
import type { MyProfile } from "@/interfaces/profile.interface";
import type { Availability } from "@/interfaces/talent.interface";
import { commaList, wholeNumber } from "./fields";
import { memberSteps } from "./personal-form";
import { StepForm } from "./step-form";

const text = (max: number) =>
  z.string().trim().max(max, `Keep this under ${max} characters.`);
const schema = z.object({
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

export function WorkForm() {
  const profile = useProfile();
  return (
    <QueryState queries={[profile]}>
      {() => <Form profile={profile.data!} />}
    </QueryState>
  );
}

function Form({ profile: { work, skills } }: { profile: MyProfile }) {
  const router = useRouter();
  const { data: user } = useCurrentUser();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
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
    },
  });
  const save = useSaveWork();
  const submit = handleSubmit((v) =>
    save.mutate(v, {
      onSuccess: () => {
        toast.success("Your profile is saved.");
        router.push(homeForRoles(user?.roles ?? []));
      },
    }),
  );
  return (
    <StepForm
      steps={memberSteps}
      current="Professional"
      title="Professional information"
      intro="Add what you can now. You can come back and change it later."
      submitLabel="Finish"
      pending={save.isPending || save.isSuccess}
      error={save.error}
      back={
        <ButtonLink href="/onboarding/personal" variant="outline">
          Back
        </ButtonLink>
      }
      onSubmit={submit}
    >
      <Field
        label="Occupation"
        placeholder="Accountant"
        error={errors.occupation?.message}
        {...register("occupation")}
      />
      <Field
        label="Skills, separated by commas"
        placeholder="Payroll, audit"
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
        placeholder="BSc Accounting"
        error={errors.education?.message}
        {...register("education")}
      />
      <Field
        label="Certifications"
        placeholder="ICAN"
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
    </StepForm>
  );
}
