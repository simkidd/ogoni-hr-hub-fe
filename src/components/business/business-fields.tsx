"use client";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { z } from "zod";
import { CommunitySelect } from "@/components/onboarding/community-select";
import { commaList, wholeNumber } from "@/components/onboarding/fields";
import { Field, TextArea } from "@/components/ui/field";
import type { MyBusiness } from "@/interfaces/business.interface";

export const businessSchema = z.object({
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
export type BusinessValues = z.input<typeof businessSchema>;

export const businessDefaults = (business?: MyBusiness): BusinessValues => ({
  name: business?.name ?? "",
  category: business?.category ?? "",
  communityId: business?.communityId ?? "",
  yearsOperating: business?.yearsOperating?.toString() ?? "",
  employeeCount: business?.employeeCount?.toString() ?? "",
  products: business?.products.join(", ") ?? "",
  fundingInterests: business?.fundingInterests.join(", ") ?? "",
  description: business?.description ?? "",
  isPublic: business?.isPublic ?? true,
});

/** The same fields for adding a business and for editing it. */
export function BusinessFields({
  register,
  errors,
}: {
  register: UseFormRegister<BusinessValues>;
  errors: FieldErrors<BusinessValues>;
}) {
  return (
    <>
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
    </>
  );
}
