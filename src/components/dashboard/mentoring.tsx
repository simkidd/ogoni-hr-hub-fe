"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { commaList } from "@/components/onboarding/fields";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Field, TextArea } from "@/components/ui/field";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import {
  useAnswerRequest,
  useSaveMentorProfile,
} from "@/hooks/mutations/use-support-actions";
import {
  useAdviceRequests,
  useMentorProfile,
  useMentorRequests,
} from "@/hooks/queries/use-mentorship";
import { useProfile } from "@/hooks/queries/use-profile";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import type {
  AdviceRequest,
  MentorProfile,
} from "@/interfaces/mentorship.interface";
import {
  EndButton,
  MentorDirectory,
  RequestLine,
  RequestList,
} from "./mentors";
import { Box, Nothing, PageHead, Panel, Tag } from "./parts";

type Tab = "" | "sent" | "advise";

/** Asking for advice, and giving it. */
export function Mentoring() {
  const sent = useMentorRequests();
  const received = useAdviceRequests();
  const {
    filter: { tab },
    change,
  } = useUrlFilter<{ tab: Tab }>(
    { tab: "" },
    { tab: oneOf(["sent", "advise"]) },
  );
  return (
    <>
      <PageHead
        title="Mentors"
        intro="Get advice from people with experience, or give it to others."
      />
      <FilterTabs
        value={tab}
        onChange={(tab) => change({ tab })}
        tabs={[
          { value: "", label: "Find a mentor" },
          { value: "sent", label: "My requests", count: sent.data?.length },
          {
            value: "advise",
            label: "Give advice",
            count: received.data?.filter((r) => r.status === "PENDING").length,
          },
        ]}
      />
      {tab === "" && <MentorDirectory />}
      {tab === "sent" && (
        <QueryState queries={[sent]}>
          {() =>
            sent.data!.length ? (
              <RequestList>
                {sent.data!.map((r) => (
                  <RequestLine key={r.id} request={r} person={r.mentor}>
                    {r.status === "ACCEPTED" && (
                      <div className="mt-3">
                        <EndButton id={r.id} name={r.mentor.name} />
                      </div>
                    )}
                  </RequestLine>
                ))}
              </RequestList>
            ) : (
              <Nothing>
                You have not asked a mentor yet. Find one to begin.
              </Nothing>
            )
          }
        </QueryState>
      )}
      {tab === "advise" && <GiveAdvice />}
    </>
  );
}

function GiveAdvice() {
  const profile = useProfile();
  const mentor = useMentorProfile();
  const requests = useAdviceRequests();
  const [editing, setEditing] = useState(false);
  const close = () => setEditing(false);
  return (
    <>
      <QueryState queries={[profile, mentor, requests]}>
        {() => {
          const mine = mentor.data!;
          return (
            <>
              <Box title={mine ? "Your mentor profile" : "Offer your advice"}>
                {mine ? (
                  <div className="grid gap-2 text-[15px]">
                    <p>
                      <span className="font-semibold">You can help with:</span>{" "}
                      {mine.expertise.join(", ")}
                    </p>
                    {mine.bio && <p>{mine.bio}</p>}
                    <p>
                      <Tag tone={mine.isAcceptingRequests ? "good" : "plain"}>
                        {mine.isAcceptingRequests
                          ? "Taking requests"
                          : "Not taking requests"}
                      </Tag>
                    </p>
                    {profile.data!.verification !== "VERIFIED" && (
                      <p className="text-muted">
                        People can find you after an officer approves your
                        profile.
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-[15px] text-muted">
                    Say what you know and how you can help. People who want
                    advice send you a request, and you choose whom to accept.
                    Your phone number and email are shown only to those you
                    accept.
                  </p>
                )}
                <Button
                  type="button"
                  variant={mine ? "outline" : "primary"}
                  className="mt-4"
                  onClick={() => setEditing(true)}
                >
                  {mine ? "Edit mentor profile" : "Become a mentor"}
                </Button>
              </Box>
              {(mine || requests.data!.length > 0) && (
                <Panel title="People asking you">
                  {requests.data!.length ? (
                    <RequestList>
                      {requests.data!.map((r) => (
                        <Received key={r.id} request={r} />
                      ))}
                    </RequestList>
                  ) : (
                    <Nothing>Nobody has asked for your advice yet.</Nothing>
                  )}
                </Panel>
              )}
            </>
          );
        }}
      </QueryState>
      <FormModal
        open={editing}
        onClose={close}
        title={mentor.data ? "Edit mentor profile" : "Become a mentor"}
        text="This is what people see before they ask you."
      >
        {mentor.data !== undefined && (
          <MentorForm profile={mentor.data} onClose={close} />
        )}
      </FormModal>
    </>
  );
}

function Received({ request: r }: { request: AdviceRequest }) {
  const answer = useAnswerRequest();
  const [declining, setDeclining] = useState(false);
  const { name } = r.mentee;
  return (
    <RequestLine request={r} person={r.mentee}>
      <div className="mt-3 flex flex-wrap gap-2.5 empty:hidden">
        {r.status === "PENDING" && (
          <>
            <Button
              type="button"
              variant="forest"
              aria-label={`Accept ${name}`}
              pending={answer.isPending && !declining}
              onClick={() =>
                answer.mutate(
                  { id: r.id, status: "ACCEPTED" },
                  {
                    onSuccess: () =>
                      toast.success(
                        `Accepted. You and ${name} can now see each other's phone and email.`,
                      ),
                  },
                )
              }
            >
              Accept
            </Button>
            <Button
              type="button"
              variant="outline"
              aria-label={`Decline ${name}`}
              disabled={answer.isPending}
              onClick={() => setDeclining(true)}
            >
              Decline
            </Button>
          </>
        )}
        {r.status === "ACCEPTED" && <EndButton id={r.id} name={name} />}
      </div>
      <ConfirmModal
        open={declining}
        title={`Decline ${name}?`}
        text="They will see that you declined. They can ask you again."
        confirmLabel="Decline"
        danger
        pending={answer.isPending}
        onClose={() => setDeclining(false)}
        onConfirm={() =>
          answer.mutate(
            { id: r.id, status: "DECLINED" },
            {
              onSuccess: () => {
                toast.success("Request declined.");
                setDeclining(false);
              },
            },
          )
        }
      />
    </RequestLine>
  );
}

const schema = z.object({
  expertise: commaList(10, 60).refine(
    (list) => list.length > 0,
    "Enter at least one thing you can help with.",
  ),
  bio: z.string().trim().max(1000, "Keep this under 1000 characters."),
  isAcceptingRequests: z.boolean(),
});

function MentorForm({
  profile,
  onClose,
}: {
  profile: MentorProfile | null;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      expertise: profile?.expertise.join(", ") ?? "",
      bio: profile?.bio ?? "",
      isAcceptingRequests: profile?.isAcceptingRequests ?? true,
    },
  });
  const save = useSaveMentorProfile();
  return (
    <ModalForm
      submitLabel="Save"
      pending={save.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit((v) =>
        save.mutate(v, {
          onSuccess: () => {
            toast.success("Mentor profile saved.");
            onClose();
          },
        }),
      )}
    >
      <div className="grid gap-4.5 sm:col-span-2">
        <Field
          label="What can you help with? Separate with commas"
          placeholder="Audit, job interviews"
          error={errors.expertise?.message}
          {...register("expertise")}
        />
        <TextArea
          label="How do you like to help? (optional)"
          placeholder="An hour a month by phone."
          error={errors.bio?.message}
          {...register("bio")}
        />
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-0.5 size-5 accent-forest"
            {...register("isAcceptingRequests")}
          />
          I am taking new requests.
        </label>
      </div>
    </ModalForm>
  );
}
