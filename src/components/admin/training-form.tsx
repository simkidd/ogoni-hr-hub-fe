"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { PanelForm, PanelHead } from "@/components/dashboard/record-parts";
import { Button } from "@/components/ui/button";
import { Field, Select, TextArea } from "@/components/ui/field";
import { useSaveTraining } from "@/hooks/mutations/use-manage-opportunities";
import type { ManagedTraining } from "@/interfaces/opportunity.interface";
import { lastDay, optionalNumber, text } from "./form-rules";
import { choices, programmeStates } from "./tags";

const day = z
  .string()
  .transform((value) => (value ? `${value}T00:00:00.000Z` : null));

const schema = z.object({
  title: text(120, "Enter the name of the course."),
  provider: text(120, "Enter who gives the course."),
  status: z.enum(["DRAFT", "OPEN", "PAUSED", "CLOSED"]),
  location: z
    .string()
    .trim()
    .max(120, "Use 120 characters or less.")
    .transform((place) => place || null),
  places: optionalNumber(100_000, "Enter a whole number, up to 100,000."),
  startsAt: day,
  endsAt: day,
  closesAt: lastDay,
  description: text(3000, "Say what people learn."),
});

/** Adds a course, or changes the one it is given. */
export function TrainingForm({
  course,
  onClose,
}: {
  course: ManagedTraining | null;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: course?.title ?? "",
      provider: course?.provider ?? "",
      status: course?.status ?? "DRAFT",
      location: course?.location ?? "",
      places: course?.places?.toString() ?? "",
      startsAt: course?.startsAt?.slice(0, 10) ?? "",
      endsAt: course?.endsAt?.slice(0, 10) ?? "",
      closesAt: course?.closesAt?.slice(0, 10) ?? "",
      description: course?.description ?? "",
    },
  });
  const save = useSaveTraining();
  return (
    <>
      <PanelHead
        title={course ? "Edit course" : "Add a course"}
        text={
          course?.title ?? "Only staff see a draft. Open it when it is ready."
        }
        onClose={onClose}
      />
      <PanelForm
        onSubmit={handleSubmit((v) => {
          if (v.startsAt && v.endsAt && v.endsAt < v.startsAt)
            return setError(
              "endsAt",
              { message: "It cannot end before it starts." },
              { shouldFocus: true },
            );
          save.mutate(
            { id: course?.id, ...v },
            {
              onSuccess: () => {
                toast.success(`${v.title} is saved.`);
                onClose();
              },
            },
          );
        })}
        buttons={<Button pending={save.isPending}>Save</Button>}
      >
        <Field
          label="Name"
          error={errors.title?.message}
          {...register("title")}
        />
        <Field
          label="Provider"
          error={errors.provider?.message}
          {...register("provider")}
        />
        <div className="grid grid-cols-2 items-start gap-4">
          <Field
            label="Place (optional)"
            error={errors.location?.message}
            {...register("location")}
          />
          <Field
            label="How many places (optional)"
            inputMode="numeric"
            error={errors.places?.message}
            {...register("places")}
          />
          <Field
            label="Starts (optional)"
            type="date"
            {...register("startsAt")}
          />
          <Field
            label="Ends (optional)"
            type="date"
            error={errors.endsAt?.message}
            {...register("endsAt")}
          />
          <Field
            label="Last day to apply (optional)"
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
          label="About the course"
          error={errors.description?.message}
          {...register("description")}
        />
      </PanelForm>
    </>
  );
}
