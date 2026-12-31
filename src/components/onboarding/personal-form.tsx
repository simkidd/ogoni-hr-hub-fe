"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "nextjs-toploader/app";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Field, Select } from "@/components/ui/field";
import { QueryState } from "@/components/ui/query-state";
import { useSavePersonal } from "@/hooks/mutations/use-save-profile";
import { useLocations } from "@/hooks/queries/use-locations";
import { useProfile } from "@/hooks/queries/use-profile";
import type { MyProfile } from "@/interfaces/profile.interface";
import { CommunitySelect } from "./community-select";
import { phoneNumber } from "./fields";
import { StepForm } from "./step-form";

export const memberSteps = ["Account", "Personal", "Professional"];

const schema = z.object({
  communityId: z.string().min(1, "Choose your community."),
  phone: phoneNumber,
  gender: z.string(),
  currentLocation: z.string().trim().max(120),
});

export function PersonalForm() {
  const profile = useProfile();
  const locations = useLocations();
  return (
    <QueryState queries={[profile, locations]}>
      {() => <Form profile={profile.data!} />}
    </QueryState>
  );
}

function Form({ profile }: { profile: MyProfile }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      communityId: profile.communityId ?? "",
      phone: profile.phone,
      gender: profile.gender ?? "",
      currentLocation: profile.currentLocation ?? "",
    },
  });
  const save = useSavePersonal();
  const submit = handleSubmit((v) =>
    save.mutate(v, {
      onSuccess: () => {
        toast.success("Personal information saved.");
        router.push("/onboarding/professional");
      },
    }),
  );
  return (
    <StepForm
      steps={memberSteps}
      current="Personal"
      title="Personal information"
      intro="Your phone number and email are never shown on public pages."
      pending={save.isPending || save.isSuccess}
      onSubmit={submit}
    >
      <Field label="Full name" value={profile.fullName} readOnly />
      <Field
        label="Phone"
        type="tel"
        autoComplete="tel"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <CommunitySelect
        label="Community"
        error={errors.communityId?.message}
        {...register("communityId")}
      />
      <Field
        label="Current location"
        placeholder="Port Harcourt"
        error={errors.currentLocation?.message}
        {...register("currentLocation")}
      />
      <Select label="Gender (optional)" {...register("gender")}>
        <option value="">Prefer not to say</option>
        <option>Female</option>
        <option>Male</option>
      </Select>
    </StepForm>
  );
}
