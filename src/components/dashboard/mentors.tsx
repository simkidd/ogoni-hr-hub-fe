"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { textLink } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Field, TextArea } from "@/components/ui/field";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import {
  useAnswerRequest,
  useAskMentor,
} from "@/hooks/mutations/use-support-actions";
import { useMentorRequests, useMentors } from "@/hooks/queries/use-mentorship";
import { joined, placeOf } from "@/lib/format";
import type {
  AdviceRequest,
  Mentor,
  MentorRequest,
} from "@/interfaces/mentorship.interface";
import { card, Initials, Nothing, Panel, Tag, type Tone } from "./parts";

const requestStatuses: Record<
  MentorRequest["status"],
  [label: string, tone: Tone]
> = {
  PENDING: ["Waiting for an answer", "now"],
  ACCEPTED: ["Accepted", "done"],
  DECLINED: ["Declined", "plain"],
  ENDED: ["Ended", "plain"],
};

/** What this person asked mentors. Shows nothing before the first request. */
export function SentRequests() {
  const requests = useMentorRequests();
  if (!requests.data?.length) return null;
  return (
    <Panel title="Your mentor requests">
      <RequestList>
        {requests.data.map((r) => (
          <RequestLine key={r.id} request={r} person={r.mentor} />
        ))}
      </RequestList>
    </Panel>
  );
}

export const RequestList = ({ children }: { children: React.ReactNode }) => (
  <ul className={`${card} divide-y divide-line px-5`}>{children}</ul>
);

/** One request, sent or received. `children` are the buttons. */
export function RequestLine({
  request: r,
  person,
  children,
}: {
  request: MentorRequest | AdviceRequest;
  person: MentorRequest["mentor"];
  children?: React.ReactNode;
}) {
  const [label, tone] = requestStatuses[r.status];
  return (
    <li className="py-4">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div className="min-w-0">
          <h3 className="font-semibold">{person.name}</h3>
          <p className="text-sm text-muted">{r.topic}</p>
          {children && r.message && (
            <p className="mt-2 text-[15px] break-words whitespace-pre-line">
              {r.message}
            </p>
          )}
          {r.status === "ACCEPTED" && (
            <p className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
              {person.email && (
                <a
                  href={`mailto:${person.email}`}
                  className={`${textLink} break-all`}
                >
                  {person.email}
                </a>
              )}
              {person.phone && (
                <a href={`tel:${person.phone}`} className={textLink}>
                  {person.phone}
                </a>
              )}
            </p>
          )}
        </div>
        <Tag tone={tone}>{label}</Tag>
      </div>
      {children}
    </li>
  );
}

/** Ends advice that was accepted. The mentor and the other person can both do it. */
export function EndButton({ id, name }: { id: string; name: string }) {
  const [asking, setAsking] = useState(false);
  const answer = useAnswerRequest();
  return (
    <>
      <Button
        type="button"
        variant="outline"
        aria-label={`End mentoring with ${name}`}
        onClick={() => setAsking(true)}
      >
        End mentoring
      </Button>
      <ConfirmModal
        open={asking}
        title={`End mentoring with ${name}?`}
        text="You will no longer see each other's phone number and email here."
        confirmLabel="End mentoring"
        danger
        pending={answer.isPending}
        onClose={() => setAsking(false)}
        onConfirm={() =>
          answer.mutate(
            { id, status: "ENDED" },
            {
              onSuccess: () => {
                toast.success(`Mentoring with ${name} has ended.`);
                setAsking(false);
              },
            },
          )
        }
      />
    </>
  );
}

/** Everyone who is taking requests, with asking them. */
export function MentorDirectory() {
  const mentors = useMentors();
  const [mentor, setMentor] = useState<Mentor | null>(null);
  return (
    <>
      <Panel title="Mentors taking requests">
        <QueryState queries={[mentors]}>
          {() =>
            mentors.data!.length ? (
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
                              ? joined(", ", m.basedIn.city, m.basedIn.country)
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
            )
          }
        </QueryState>
      </Panel>

      <FormModal
        open={!!mentor}
        onClose={() => setMentor(null)}
        title={mentor ? `Ask ${mentor.name}` : "Ask"}
        text="The mentor sees your phone number and email only after accepting."
      >
        {mentor && <AskForm id={mentor.id} onClose={() => setMentor(null)} />}
      </FormModal>
    </>
  );
}

const question = z.object({
  topic: z.string().trim().min(1, "Enter what you need advice on.").max(120),
  message: z.string().trim().max(1000),
});

function AskForm({ id, onClose }: { id: string; onClose: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(question),
    defaultValues: { topic: "", message: "" },
  });
  const ask = useAskMentor();
  return (
    <ModalForm
      submitLabel="Send request"
      pending={ask.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit((v) =>
        ask.mutate(
          { mentorId: id, ...v },
          {
            onSuccess: () => {
              toast.success("Request sent. The mentor will answer it here.");
              onClose();
            },
          },
        ),
      )}
    >
      <div className="grid gap-4.5 sm:col-span-2">
        <Field
          label="What do you need advice on?"
          maxLength={120}
          error={errors.topic?.message}
          {...register("topic")}
        />
        <TextArea
          label="Message (optional)"
          maxLength={1000}
          error={errors.message?.message}
          {...register("message")}
        />
      </div>
    </ModalForm>
  );
}
