"use client";
import { useState } from "react";
import { toast } from "sonner";
import { textLink } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { Field, TextArea } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { QueryState } from "@/components/ui/query-state";
import {
  useApplyForTraining,
  useAskMentor,
  useWithdrawTraining,
} from "@/hooks/mutations/use-support-actions";
import { useMentorRequests, useMentors } from "@/hooks/queries/use-mentorship";
import { useMyTraining, useOpenTraining } from "@/hooks/queries/use-training";
import { formatDate, joined, placeOf } from "@/lib/format";
import type { Mentor, MentorRequest } from "@/interfaces/mentorship.interface";
import type {
  Training,
  TrainingApplication,
} from "@/interfaces/training.interface";
import {
  card,
  Initials,
  Nothing,
  PageHead,
  Panel,
  Tag,
  type Tone,
} from "./parts";

const courseStatuses: Record<
  TrainingApplication["status"],
  [label: string, tone: Tone]
> = {
  SUBMITTED: ["Applied", "plain"],
  SHORTLISTED: ["Shortlisted", "now"],
  ACCEPTED: ["You have a place", "done"],
  REJECTED: ["Not selected", "bad"],
  WITHDRAWN: ["Withdrawn", "plain"],
};
const requestStatuses: Record<
  MentorRequest["status"],
  [label: string, tone: Tone]
> = {
  PENDING: ["Waiting for an answer", "now"],
  ACCEPTED: ["Accepted", "done"],
  DECLINED: ["Declined", "plain"],
  ENDED: ["Ended", "plain"],
};

export function TrainingAndMentors() {
  const courses = useOpenTraining();
  const mine = useMyTraining();
  const mentors = useMentors();
  const requests = useMentorRequests();
  const [course, setCourse] = useState<Training | null>(null);
  const [mentor, setMentor] = useState<Mentor | null>(null);
  return (
    <>
      <PageHead
        title="Training"
        intro="Courses that are taking applications, and mentors who can advise you."
      />
      <QueryState queries={[courses, mine, mentors, requests]}>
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
                      <MyCourse key={a.id} application={a} />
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
              {requests.data!.length > 0 && (
                <Panel title="Your mentor requests">
                  <ul className={`${card} divide-y divide-line px-5`}>
                    {requests.data!.map((r) => (
                      <Request key={r.id} request={r} />
                    ))}
                  </ul>
                </Panel>
              )}
              <Panel title="Mentors taking requests">
                {mentors.data!.length ? (
                  <ul className="grid gap-4 xl:grid-cols-2">
                    {mentors.data!.map((m) => (
                      <li key={m.id} className={`${card} flex flex-col p-5`}>
                        <div className="flex items-center gap-3.5">
                          <Initials name={m.name} />
                          <div className="min-w-0">
                            <h3 className="font-semibold">{m.name}</h3>
                            <p className="text-sm text-muted">
                              {joined(
                                ", ",
                                m.basedIn?.profession,
                                m.basedIn
                                  ? joined(
                                      ", ",
                                      m.basedIn.city,
                                      m.basedIn.country,
                                    )
                                  : placeOf(m),
                              )}
                            </p>
                          </div>
                        </div>
                        {m.bio && <p className="mt-3 text-[15px]">{m.bio}</p>}
                        <p className="mt-3 text-sm">
                          <span className="font-semibold">Can help with:</span>{" "}
                          {m.expertise.join(", ")}
                        </p>
                        <div className="mt-auto pt-5">
                          <Button
                            type="button"
                            variant="outline"
                            aria-label={`Ask ${m.name} for advice`}
                            onClick={() => setMentor(m)}
                          >
                            Ask for advice
                          </Button>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Nothing>No mentors are taking requests right now.</Nothing>
                )}
              </Panel>
            </>
          );
        }}
      </QueryState>
      <Modal
        open={!!course}
        onClose={() => setCourse(null)}
        title={course ? `Apply for ${course.title}` : "Apply"}
      >
        {course && (
          <ApplyForm
            key={course.id}
            id={course.id}
            onDone={() => setCourse(null)}
          />
        )}
      </Modal>
      <Modal
        open={!!mentor}
        onClose={() => setMentor(null)}
        title={mentor ? `Ask ${mentor.name}` : "Ask"}
      >
        {mentor && (
          <AskForm
            key={mentor.id}
            id={mentor.id}
            onDone={() => setMentor(null)}
          />
        )}
      </Modal>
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

function MyCourse({ application: a }: { application: TrainingApplication }) {
  const withdraw = useWithdrawTraining();
  const [label, tone] = courseStatuses[a.status];
  return (
    <li className={`${card} p-5`}>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div>
          <h3 className="font-semibold">{a.training.title}</h3>
          <p className="text-sm text-muted">{courseFacts(a.training)}</p>
        </div>
        <Tag tone={tone}>{label}</Tag>
      </div>
      {(a.status === "SUBMITTED" || a.status === "SHORTLISTED") && (
        <button
          type="button"
          aria-label={`Withdraw: ${a.training.title}`}
          disabled={withdraw.isPending}
          onClick={() =>
            withdraw.mutate(a.id, {
              onSuccess: () => toast.success("Application withdrawn."),
            })
          }
          className={`${textLink} mt-3 text-[15px]`}
        >
          Withdraw
        </button>
      )}
    </li>
  );
}

function Request({ request: r }: { request: MentorRequest }) {
  const [label, tone] = requestStatuses[r.status];
  return (
    <li className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 py-4">
      <div className="min-w-0">
        <h3 className="font-semibold">{r.mentor.name}</h3>
        <p className="text-sm text-muted">{r.topic}</p>
        {r.status === "ACCEPTED" && (
          <p className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
            {r.mentor.email && (
              <a
                href={`mailto:${r.mentor.email}`}
                className={`${textLink} break-all`}
              >
                {r.mentor.email}
              </a>
            )}
            {r.mentor.phone && (
              <a href={`tel:${r.mentor.phone}`} className={textLink}>
                {r.mentor.phone}
              </a>
            )}
          </p>
        )}
      </div>
      <Tag tone={tone}>{label}</Tag>
    </li>
  );
}

const read = (form: HTMLFormElement, name: string) =>
  String(new FormData(form).get(name) ?? "").trim();

function ApplyForm({ id, onDone }: { id: string; onDone: () => void }) {
  const apply = useApplyForTraining();
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        apply.mutate(
          { id, statement: read(e.currentTarget, "statement") },
          {
            onSuccess: () => {
              toast.success("Application sent.");
              onDone();
            },
          },
        );
      }}
    >
      <TextArea
        label="Why do you want to join? (optional)"
        name="statement"
        maxLength={2000}
      />
      <Button pending={apply.isPending}>
        {apply.isPending ? "Sending…" : "Send application"}
      </Button>
    </form>
  );
}

function AskForm({ id, onDone }: { id: string; onDone: () => void }) {
  const ask = useAskMentor();
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        ask.mutate(
          {
            mentorId: id,
            topic: read(e.currentTarget, "topic"),
            message: read(e.currentTarget, "message"),
          },
          {
            onSuccess: () => {
              toast.success("Request sent. The mentor will answer it here.");
              onDone();
            },
          },
        );
      }}
    >
      <Field
        label="What do you need advice on?"
        name="topic"
        required
        maxLength={120}
      />
      <TextArea label="Message (optional)" name="message" maxLength={1000} />
      <p className="text-sm text-muted">
        The mentor sees your phone number and email only after accepting.
      </p>
      <Button pending={ask.isPending}>
        {ask.isPending ? "Sending…" : "Send request"}
      </Button>
    </form>
  );
}
