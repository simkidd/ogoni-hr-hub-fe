"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useRouter } from "nextjs-toploader/app";
import type { z } from "zod";
import { ButtonLink } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { useSaveWork } from "@/hooks/mutations/use-save-profile";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useProfile } from "@/hooks/queries/use-profile";
import { homeForRoles } from "@/lib/roles";
import type { MyProfile } from "@/interfaces/profile.interface";
import { memberSteps } from "./personal-form";
import { StepForm } from "./step-form";
import {
  workDefaults,
  WorkFields,
  workSchema,
  type WorkValues,
} from "./work-fields";

export function WorkForm() {
  const profile = useProfile();
  return (
    <QueryState queries={[profile]}>
      {() => <Form profile={profile.data!} />}
    </QueryState>
  );
}

function Form({ profile }: { profile: MyProfile }) {
  const router = useRouter();
  const { data: user } = useCurrentUser();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WorkValues, unknown, z.output<typeof workSchema>>({
    resolver: zodResolver(workSchema),
    defaultValues: workDefaults(profile),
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
      back={
        <ButtonLink href="/onboarding/personal" variant="outline">
          Back
        </ButtonLink>
      }
      onSubmit={submit}
    >
      <WorkFields
        register={register}
        errors={errors}
        kind={user?.roles.includes("ARTISAN") ? "trade" : "office"}
      />
    </StepForm>
  );
}
