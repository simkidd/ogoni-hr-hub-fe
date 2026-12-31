"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "nextjs-toploader/app";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  businessDefaults,
  BusinessFields,
  businessSchema,
} from "@/components/business/business-fields";
import { QueryState } from "@/components/ui/query-state";
import { useCreateBusiness } from "@/hooks/mutations/use-save-business";
import { useLocations } from "@/hooks/queries/use-locations";
import { StepForm } from "./step-form";

export function BusinessForm() {
  const locations = useLocations();
  return <QueryState queries={[locations]}>{() => <Form />}</QueryState>;
}

function Form() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(businessSchema),
    defaultValues: businessDefaults(),
  });
  const save = useCreateBusiness();
  const submit = handleSubmit((v) =>
    save.mutate(v, {
      onSuccess: () => {
        toast.success("Business added. An officer will check it.");
        router.push("/dashboard/entrepreneur");
      },
    }),
  );
  return (
    <StepForm
      steps={["Account", "Business"]}
      current="Business"
      title="Tell us about your business"
      intro="An officer checks each new business. You can use your dashboard while you wait."
      submitLabel="Finish"
      pending={save.isPending || save.isSuccess}
      onSubmit={submit}
    >
      <BusinessFields register={register} errors={errors} />
    </StepForm>
  );
}
