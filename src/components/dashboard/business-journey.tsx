import { Check, Circle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import type { MyBusiness } from "@/interfaces/business.interface";
import type { FundingApplication } from "@/interfaces/funding.interface";
import type { MentorRequest } from "@/interfaces/mentorship.interface";
import type { TrainingApplication } from "@/interfaces/training.interface";
import { card, Tag } from "./parts";

interface Stage {
  title: string;
  text: string;
  tasks: [label: string, done: boolean][];
  action?: { label: string; href: string };
}

const base = "/dashboard/entrepreneur";

export function journeyStages({
  business,
  applications,
  training,
  mentors,
}: {
  business?: MyBusiness;
  applications: FundingApplication[];
  training: TrainingApplication[];
  mentors: MentorRequest[];
}): Stage[] {
  const verified = business?.verification === "VERIFIED";
  const sent = applications.some((a) => a.status !== "DRAFT");
  const waiting = applications.some((a) =>
    ["SUBMITTED", "UNDER_REVIEW", "SHORTLISTED"].includes(a.status),
  );
  const draft = applications.some((a) => a.status === "DRAFT");
  return [
    {
      title: "Set up",
      text: "Your business profile",
      tasks: [
        ["Business added", !!business],
        ["Products listed", !!business?.products.length],
      ],
      action: business
        ? { label: "Add products", href: `${base}/business` }
        : { label: "Add your business", href: "/onboarding/entrepreneur" },
    },
    {
      title: "Get verified",
      text: "Checked by an officer",
      tasks: [
        ["Sent to an officer", !!business],
        ["Verified", verified],
      ],
    },
    {
      title: "Get funded",
      text: "Apply for a programme",
      tasks: [
        ["Application sent", sent],
        ["Funding approved", applications.some((a) => a.status === "APPROVED")],
      ],
      action: draft
        ? { label: "Finish draft", href: "/applications/new/applicant" }
        : waiting
          ? undefined
          : { label: "Find funding", href: `${base}/funding` },
    },
    {
      title: "Grow",
      text: "Learn and sell more",
      tasks: [
        ["Training course", training.some((t) => t.status === "ACCEPTED")],
        ["Mentor", mentors.some((m) => m.status === "ACCEPTED")],
      ],
      action: { label: "See courses", href: `${base}/training` },
    },
  ];
}

/** Four stages. The first one that is not finished is where the owner is now. */
export function BusinessJourney({ stages }: { stages: Stage[] }) {
  const done = ({ tasks }: Stage) => tasks.every(([, ok]) => ok);
  const at = stages.findIndex((stage) => !done(stage));
  return (
    <ol className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
      {stages.map((stage, i) => (
        <li
          key={stage.title}
          aria-current={i === at ? "step" : undefined}
          className={`${card} flex flex-col p-5 ${i === at ? "border-t-4 border-t-gold pt-[17px]" : ""}`}
        >
          <div className="flex items-center justify-between gap-3">
            {done(stage) ? (
              <Tag tone="done">Done</Tag>
            ) : i === at ? (
              <Tag tone="now">You are here</Tag>
            ) : (
              <Tag>Next</Tag>
            )}
            <span className="text-[13px] text-muted">Stage {i + 1}</span>
          </div>
          <h3 className="mt-3.5 font-display text-[17px] font-semibold">
            {stage.title}
          </h3>
          <p className="mt-1 text-[15px] text-muted">{stage.text}</p>
          <ul className="mt-3 grid gap-2 text-[15px]">
            {stage.tasks.map(([label, ok]) => (
              <li key={label} className="flex items-center gap-2.5">
                {ok ? (
                  <Check aria-hidden className="size-5 text-forest" />
                ) : (
                  <Circle aria-hidden className="size-5 text-muted" />
                )}
                {label}
                <span className="sr-only">{ok ? "(done)" : "(not yet)"}</span>
              </li>
            ))}
          </ul>
          {i === at && stage.action && (
            <div className="mt-auto pt-4">
              <ButtonLink href={stage.action.href}>
                {stage.action.label}
              </ButtonLink>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
