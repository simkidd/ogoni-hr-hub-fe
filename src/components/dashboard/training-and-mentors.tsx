"use client";
import { useState } from "react";
import { toast } from "sonner";
import { textLink } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { FormModal } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import {
  useApplyForTraining,
  useWithdrawTraining,
} from "@/hooks/mutations/use-support-actions";
import { useMyTraining, useOpenTraining } from "@/hooks/queries/use-training";
import { formatDate, joined } from "@/lib/format";
import type {
  Training,
  TrainingApplication,
} from "@/interfaces/training.interface";
import { card, Nothing, PageHead, Panel, Tag } from "./parts";
import { MentorDirectory, SentRequests } from "./mentors";
import {
  canWithdraw,
  opportunityStatuses,
  StatementForm,
} from "./statement-form";

/** `withMentors` is off where mentors have a page of their own. */
export function TrainingAndMentors({
  withMentors = true,
}: {
  withMentors?: boolean;
}) {
  const courses = useOpenTraining();
  const mine = useMyTraining();
  const [course, setCourse] = useState<Training | null>(null);
  const [leaving, setLeaving] = useState<TrainingApplication | null>(null);
  const apply = useApplyForTraining();
  const withdraw = useWithdrawTraining();
  return (
    <>
      <PageHead
        title="Training"
        intro={
          withMentors
            ? "Courses that are taking applications, and mentors who can advise you."
            : "Courses that are taking applications."
        }
      />
      <QueryState queries={[courses, mine]}>
        {() => {
          const active = mine.data!.filter((a) => a.status !== "WITHDRAWN");
          const open = courses.data!.filter(
            (c) => !active.some((a) => a.training.id === c.id),
          );
          return (
            <>
              {active.length > 0 && (
                <Panel title="Your courses">
                  <ul className="grid gap-4">
                    {active.map((a) => (
                      <MyCourse
                        key={a.id}
                        application={a}
                        onWithdraw={() => setLeaving(a)}
                      />
                    ))}
                  </ul>
                </Panel>
              )}
              <Panel title="Open courses">
                {open.length ? (
                  <ul className="grid gap-4 xl:grid-cols-2">
                    {open.map((c) => (
                      <li key={c.id} className={`${card} flex flex-col p-5`}>
                        <h3 className="font-display text-lg font-semibold tracking-[-0.01em]">
                          {c.title}
                        </h3>
                        <p className="text-sm text-muted">{courseFacts(c)}</p>
                        <p className="mt-3 text-[15px]">{c.description}</p>
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                          <Button
                            type="button"
                            variant="outline"
                            aria-label={`Apply: ${c.title}`}
                            onClick={() => setCourse(c)}
                          >
                            Apply
                          </Button>
                          {c.closesAt && (
                            <span className="text-sm text-muted">
                              Closes {formatDate(c.closesAt)}
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Nothing>There are no other open courses right now.</Nothing>
                )}
              </Panel>
            </>
          );
        }}
      </QueryState>
      {withMentors && (
        <>
          <SentRequests />
          <MentorDirectory />
        </>
      )}
      <FormModal
        open={!!course}
        onClose={() => setCourse(null)}
        title={course ? `Apply for ${course.title}` : "Apply"}
        text={course ? courseFacts(course) : ""}
      >
        {course && (
          <StatementForm
            id={course.id}
            label="Why do you want to join? (optional)"
            apply={apply}
            onClose={() => setCourse(null)}
          />
        )}
      </FormModal>
      <ConfirmModal
        open={!!leaving}
        title="Withdraw your application?"
        text={`The organiser will no longer consider you for ${leaving?.training.title ?? "this course"}.`}
        confirmLabel="Withdraw"
        danger
        pending={withdraw.isPending}
        onClose={() => setLeaving(null)}
        onConfirm={() =>
          leaving &&
          withdraw.mutate(leaving.id, {
            onSuccess: () => {
              toast.success("Application withdrawn.");
              setLeaving(null);
            },
          })
        }
      />
    </>
  );
}

const courseFacts = (c: Training) =>
  joined(
    ", ",
    c.provider,
    c.location,
    c.startsAt && `starts ${formatDate(c.startsAt)}`,
    c.places !== null && `${c.places} places`,
  );

function MyCourse({
  application: a,
  onWithdraw,
}: {
  application: TrainingApplication;
  onWithdraw: () => void;
}) {
  const [label, tone] = opportunityStatuses[a.status];
  return (
    <li className={`${card} p-5`}>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div>
          <h3 className="font-semibold">{a.training.title}</h3>
          <p className="text-sm text-muted">{courseFacts(a.training)}</p>
        </div>
        <Tag tone={tone}>{label}</Tag>
      </div>
      {canWithdraw(a) && (
        <button
          type="button"
          aria-label={`Withdraw: ${a.training.title}`}
          onClick={onWithdraw}
          className={`${textLink} mt-3 text-[15px]`}
        >
          Withdraw
        </button>
      )}
    </li>
  );
}
