"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Field, TextArea } from "@/components/ui/field";
import { QueryState } from "@/components/ui/query-state";
import { useCreateBusiness } from "@/hooks/mutations/use-create-business";
import { useLocations } from "@/hooks/queries/use-locations";
import { CommunitySelect } from "./community-select";
import { commaList, wholeNumber } from "./fields";
import { StepForm } from "./step-form";

const schema = z.object({
  name: z.string().trim().min(1, "Enter the business name.").max(120),
  category: z.string().trim().min(1, "Enter a category.").max(60),
  communityId: z.string().min(1, "Choose a community."),
  yearsOperating: wholeNumber(200),
  employeeCount: wholeNumber(100_000),
  products: commaList(20, 60),
  fundingInterests: commaList(10, 60),
  description: z.string().trim().max(1000),
  isPublic: z.boolean(),
});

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
  } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      category: "",
      communityId: "",
      yearsOperating: "",
      employeeCount: "",
      products: "",
      fundingInterests: "",
      description: "",
      isPublic: true,
    },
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
      error={save.error}
      onSubmit={submit}
    >
      <Field
        label="Business name"
        autoComplete="organization"
        error={errors.name?.message}
        {...register("name")}
      />
      <Field
        label="Category"
        placeholder="Food processing"
        error={errors.category?.message}
        {...register("category")}
      />
      <CommunitySelect
        label="Community"
        error={errors.communityId?.message}
        {...register("communityId")}
      />
      <Field
        label="Years operating"
        inputMode="numeric"
        error={errors.yearsOperating?.message}
        {...register("yearsOperating")}
      />
      <Field
        label="Employees"
        inputMode="numeric"
        error={errors.employeeCount?.message}
        {...register("employeeCount")}
      />
      <Field
        label="Products and services, separated by commas"
        placeholder="Garri, cassava flour"
        error={errors.products?.message}
        {...register("products")}
      />
      <Field
        label="Funding interests, separated by commas"
        placeholder="Equipment, packaging"
        error={errors.fundingInterests?.message}
        {...register("fundingInterests")}
      />
      <div className="grid gap-5 sm:col-span-2">
        <TextArea
          label="Description"
          error={errors.description?.message}
          {...register("description")}
        />
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-0.5 size-5 accent-forest"
            {...register("isPublic")}
          />
          Show this business in the public directory.
        </label>
      </div>
    </StepForm>
  );
}
