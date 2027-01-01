"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Initials, Tag } from "@/components/dashboard/parts";
import {
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { textLink } from "@/components/site/section";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Drawer } from "@/components/ui/drawer";
import { useAnswerApplicant } from "@/hooks/mutations/use-hiring-actions";
import { useMyJobs } from "@/hooks/queries/use-hiring";
import {
  availabilities,
  joined,
  jobTypes,
  placeOf,
  recently,
  years,
} from "@/lib/format";
import { applicantStatuses } from "@/lib/hiring";
import type { Applicant, ApplicantStatus } from "@/interfaces/job.interface";
import { SkillLists } from "./skill-lists";

type Answer = Exclude<ApplicantStatus, "SUBMITTED">;

/** The next steps from each status, the usual one first. "Not selected" is always the last. */
const steps: Record<ApplicantStatus, Answer[]> = {
  SUBMITTED: ["SHORTLISTED", "INTERVIEW", "REJECTED"],
  SHORTLISTED: ["INTERVIEW", "HIRED", "REJECTED"],
  INTERVIEW: ["HIRED", "REJECTED"],
  HIRED: ["SHORTLISTED"],
  REJECTED: ["SHORTLISTED"],
};
const labels: Record<Answer, string> = {
  SHORTLISTED: "Shortlist",
  INTERVIEW: "Interview",
  HIRED: "Hire",
  REJECTED: "Not selected",
};
const done: Record<Answer, (name: string) => string> = {
  SHORTLISTED: (name) => `${name} is on the shortlist.`,
  INTERVIEW: (name) =>
    `${name} is moved to interview. Call or email to agree a time.`,
  HIRED: (name) => `${name} is hired. Call or email about when to start.`,
  REJECTED: (name) => `${name} is marked as not selected.`,
};
/** These two are asked about first. */
const questions: Partial<
  Record<Answer, (name: string) => [title: string, text: string]>
> = {
  HIRED: (name) => [
    `Hire ${name}?`,
    "They will see that you chose them. Contact them about when to start.",
  ],
  REJECTED: (name) => [
    `Mark ${name} as not selected?`,
    "They will see that you chose someone else. You can still move them back to the shortlist.",
  ],
};

/** Everything an applicant sent, with answering them. */
export function ApplicantPanel({
  applicant,
  onClose,
}: {
  applicant: Applicant | null;
  onClose: () => void;
}) {
  const [asking, setAsking] = useState<Answer | null>(null);
  const answer = useAnswerApplicant();
  const name = applicant?.person.fullName ?? "";
  const [title, text] = (asking && questions[asking]?.(name)) ?? ["", ""];

  const send = (status: Answer) => {
    if (!applicant) return;
    answer.mutate(
      { id: applicant.id, status },
      {
        onSuccess: () => {
          toast.success(done[status](name));
          setAsking(null);
          onClose();
        },
      },
    );
  };

  return (
    <>
      <Drawer open={!!applicant} onClose={onClose} label="Applicant">
        {applicant && (
          <>
            <Details applicant={applicant} onClose={onClose} />
            <div className="flex flex-wrap gap-2.5 border-t border-rule px-5 py-4 sm:px-6">
              {steps[applicant.status].map((status, i) => (
                <Button
                  key={status}
                  type="button"
                  variant={i === 0 ? "primary" : "outline"}
                  className={
                    i === 0
                      ? "flex-1"
                      : status === "REJECTED"
                        ? "!border-transparent !text-red-800 hover:!bg-red-50"
                        : ""
                  }
                  disabled={answer.isPending}
                  pending={
                    !asking &&
                    answer.isPending &&
                    answer.variables.status === status
                  }
                  onClick={() =>
                    questions[status] ? setAsking(status) : send(status)
                  }
                >
                  {applicant.status === "HIRED" ||
                  applicant.status === "REJECTED"
                    ? "Move back to the shortlist"
                    : labels[status]}
                </Button>
              ))}
            </div>
          </>
        )}
      </Drawer>
      <ConfirmModal
        open={!!asking}
        title={title}
        text={text}
        confirmLabel={asking === "HIRED" ? "Yes, hire" : "Not selected"}
        danger={asking === "REJECTED"}
        pending={answer.isPending}
        onConfirm={() => asking && send(asking)}
        onClose={() => setAsking(null)}
      />
    </>
  );
}

function Details({
  applicant: { person: p, job, status, coverNote, submittedAt },
  onClose,
}: {
  applicant: Applicant;
  onClose: () => void;
}) {
  const jobs = useMyJobs().data;
  const wanted = jobs?.find((j) => j.id === job.id)?.skills ?? [];
  const [label, tone] = applicantStatuses[status];
  return (
    <>
      <PanelHead
        icon={<Initials name={p.fullName} />}
        title={
          <>
            {p.fullName}
            <VerifiedBadge status={p.verification} />
          </>
        }
        text={joined(", ", p.occupation, placeOf(p))}
        onClose={onClose}
      />
      <PanelBody>
        <Part>
          <div className="flex items-center justify-between gap-4">
            <span className="min-w-0">
              <span className="font-semibold">{job.title}</span>
              <span className="block text-sm text-muted">
                Applied {recently(submittedAt)}
              </span>
            </span>
            <Tag tone={tone}>{label}</Tag>
          </div>
        </Part>
        {coverNote && (
          <Part title="Their note">
            <p className="break-words whitespace-pre-line">{coverNote}</p>
          </Part>
        )}
        <Part title="Contact">
          <Facts
            rows={[
              [
                "Phone",
                <a key="phone" href={`tel:${p.phone}`} className={textLink}>
                  {p.phone}
                </a>,
              ],
              [
                "Email",
                <a
                  key="email"
                  href={`mailto:${p.email}`}
                  className={`${textLink} break-all`}
                >
                  {p.email}
                </a>,
              ],
            ]}
          />
        </Part>
        <SkillLists
          skills={p.skills}
          wanted={wanted}
          title="Skills this job asks for"
        />
        {p.bio && (
          <Part title="About">
            <p className="break-words whitespace-pre-line">{p.bio}</p>
          </Part>
        )}
        {p.workHistory && (
          <Part title="Work history">
            <p className="break-words whitespace-pre-line">{p.workHistory}</p>
          </Part>
        )}
        <Part title="Experience">
          <Facts
            rows={[
              ["Years", p.yearsExperience != null && years(p.yearsExperience)],
              ["Education", p.education],
              ["Certificates", p.certification],
              [
                "Looking for",
                p.employmentPreference
                  ? jobTypes[p.employmentPreference]
                  : "Any work",
              ],
              [
                "Availability",
                p.availability && availabilities[p.availability],
              ],
            ]}
          />
        </Part>
      </PanelBody>
    </>
  );
}
