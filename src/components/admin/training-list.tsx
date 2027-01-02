"use client";
import { useSaveTraining } from "@/hooks/mutations/use-manage-opportunities";
import { useManagedTraining } from "@/hooks/queries/use-training";
import { formatDate } from "@/lib/format";
import { LabelledDate, Opportunities } from "./opportunities";
import { TrainingForm } from "./training-form";

export function TrainingList() {
  const save = useSaveTraining();
  return (
    <Opportunities
      title="Training"
      intro="Courses that members can apply for."
      kind="course"
      path="/admin/training"
      query={useManagedTraining()}
      nameOf={(c) => c.title}
      from={{ label: "Provider", of: (c) => c.provider }}
      extra={{
        label: "Starts",
        of: (c) => (
          <LabelledDate label="Starts" date={c.startsAt} none="No start date" />
        ),
      }}
      facts={(c) => [
        ["Place", c.location],
        ["Starts", c.startsAt ? formatDate(c.startsAt) : "No start date"],
        ["Ends", c.endsAt && formatDate(c.endsAt)],
        [
          "Places taken",
          c.places !== null && `${c.applicants.ACCEPTED} of ${c.places}`,
        ],
      ]}
      texts={(c) => [["About the course", c.description]]}
      form={(course, onClose) => (
        <TrainingForm course={course} onClose={onClose} />
      )}
      saving={save.isPending}
      onStatus={({ applicants: _, ...course }, status, onSaved) =>
        save.mutate({ ...course, status }, { onSuccess: onSaved })
      }
    />
  );
}
