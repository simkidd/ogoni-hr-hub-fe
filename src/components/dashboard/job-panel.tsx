"use client";
import { Briefcase, Check, Circle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { TextArea } from "@/components/ui/field";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import { useApplyForJob, useSaveJob } from "@/hooks/mutations/use-job-actions";
import { useRemoveSaved } from "@/hooks/mutations/use-support-actions";
import { useMyJobApplications } from "@/hooks/queries/use-jobs";
import { useProfile } from "@/hooks/queries/use-profile";
import { useSavedItems } from "@/hooks/queries/use-saved-items";
import { jobDeadline, jobPay, jobTypes } from "@/lib/format";
import type { Job } from "@/interfaces/job.interface";
import { IconBox } from "./parts";
import { Facts, PanelBody, PanelHead, Part } from "./record-parts";

/** One open job, with applying and saving. `base` is the dashboard it is opened from. */
export function JobPanel({
  job,
  base,
  onClose,
}: {
  job: Job | null;
  base: string;
  onClose: () => void;
}) {
  const [applying, setApplying] = useState(false);
  const stop = () => setApplying(false);
  return (
    <>
      <Drawer open={!!job} onClose={onClose} label="Job">
        {job && (
          <>
            <PanelHead
              icon={<IconBox icon={Briefcase} />}
              title={job.title}
              text={<EmployerLine job={job} />}
              onClose={onClose}
            />
            <PanelBody>
              <JobFacts job={job} />
              <Part title="What the employer will see">
                <p>
                  Your name, phone number and email, your work details and the
                  note you write.
                </p>
              </Part>
            </PanelBody>
            <Actions job={job} base={base} onApply={() => setApplying(true)} />
          </>
        )}
      </Drawer>
      <FormModal
        open={applying && !!job}
        onClose={stop}
        title={job ? `Apply for ${job.title}` : "Apply"}
        text={
          job
            ? `${job.employer.name} will see your phone number and email. Never pay a fee to apply.`
            : ""
        }
      >
        {job && (
          <ApplyForm
            id={job.id}
            onCancel={stop}
            onSent={() => {
              stop();
              onClose();
            }}
          />
        )}
      </FormModal>
    </>
  );
}

export const EmployerLine = ({ job: { employer, location } }: { job: Job }) => (
  <>
    {employer.name}
    <VerifiedBadge status={employer.verification} />
    {employer.verification === "VERIFIED" ? " " : ", "}
    {location}
  </>
);

/** Pay, skills and the work. Also shown with an application that was sent. */
export function JobFacts({ job }: { job: Job }) {
  const mine = useProfile().data?.skills ?? [];
  return (
    <>
      <Part>
        <Facts
          rows={[
            ["Pay", jobPay(job)],
            ["Type", jobTypes[job.type]],
            ["Openings", String(job.openings)],
            ["Closes", jobDeadline(job)],
          ]}
        />
      </Part>
      {job.skills.length > 0 && (
        <Part title="Skills they ask for">
          <ul className="grid gap-2">
            {job.skills.map((skill) => {
              const known = mine.includes(skill);
              const Icon = known ? Check : Circle;
              return (
                <li
                  key={skill}
                  className={`flex items-center gap-2.5 ${known ? "" : "text-muted"}`}
                >
                  <Icon
                    aria-hidden
                    className={`size-4.5 shrink-0 ${known ? "text-forest" : ""}`}
                    strokeWidth={known ? 2.5 : 1.75}
                  />
                  {skill}, {known ? "you have this" : "not in your skills"}
                </li>
              );
            })}
          </ul>
        </Part>
      )}
      <Part title="The work">
        <p className="whitespace-pre-line">{job.description}</p>
      </Part>
      {job.requirements && (
        <Part title="Requirements">
          <p className="whitespace-pre-line">{job.requirements}</p>
        </Part>
      )}
    </>
  );
}

function Actions({
  job,
  base,
  onApply,
}: {
  job: Job;
  base: string;
  onApply: () => void;
}) {
  const applications = useMyJobApplications();
  const savedItems = useSavedItems();
  const save = useSaveJob();
  const remove = useRemoveSaved();
  const applied = applications.data?.some(
    (a) => a.job.id === job.id && a.status !== "WITHDRAWN",
  );
  const saved = savedItems.data?.find((s) => s.job?.id === job.id);
  return (
    <div className="flex gap-2.5 border-t border-rule px-5 py-4 sm:px-6">
      {applied ? (
        <ButtonLink href={`${base}/applications`} className="flex-1">
          See your application
        </ButtonLink>
      ) : (
        <Button
          type="button"
          className="flex-1"
          disabled={!applications.data}
          onClick={onApply}
        >
          Apply
        </Button>
      )}
      <Button
        type="button"
        variant="outline"
        disabled={!savedItems.data}
        pending={save.isPending || remove.isPending}
        onClick={() => (saved ? remove.mutate(saved.id) : save.mutate(job.id))}
      >
        {saved ? "Unsave" : "Save"}
      </Button>
    </div>
  );
}

function ApplyForm({
  id,
  onCancel,
  onSent,
}: {
  id: string;
  onCancel: () => void;
  onSent: () => void;
}) {
  const { register, handleSubmit } = useForm({
    defaultValues: { coverNote: "" },
  });
  const apply = useApplyForJob();
  return (
    <ModalForm
      submitLabel="Send application"
      pending={apply.isPending}
      onCancel={onCancel}
      onSubmit={handleSubmit(({ coverNote }) =>
        apply.mutate(
          { id, coverNote: coverNote.trim() },
          {
            onSuccess: () => {
              toast.success("Application sent.");
              onSent();
            },
          },
        ),
      )}
    >
      <div className="sm:col-span-2">
        <TextArea
          label="Note to the employer (optional)"
          placeholder="Say what work like this you have done, and when you can start."
          maxLength={2000}
          {...register("coverNote")}
        />
      </div>
    </ModalForm>
  );
}
