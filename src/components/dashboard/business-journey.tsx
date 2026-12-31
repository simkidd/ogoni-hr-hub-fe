import { Check, Circle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import type { MyBusiness } from "@/interfaces/business.interface";
import type { FundingApplication } from "@/interfaces/funding.interface";
import type { MentorRequest } from "@/interfaces/mentorship.interface";
import type { TrainingApplication } from "@/interfaces/training.interface";
import { card, Tag } from "./parts";

interface Stage {
  title: string;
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
      tasks: [
        ["Sent to an officer", !!business],
        ["Verified", verified],
      ],
    },
    {
      title: "Get funded",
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
    <ol
      className={`${card} grid overflow-hidden max-xl:sm:grid-cols-2 xl:grid-cols-4`}
    >
      {stages.map((stage, i) => (
        <li
          key={stage.title}
          aria-current={i === at ? "step" : undefined}
          // The lines between the stages. The outer ones are under the border of the card.
          className={`-mt-px -ml-px flex flex-col items-start border-t border-l border-line p-5 ${i === at ? "bg-[#fbf4e2]" : ""}`}
        >
          {done(stage) ? (
            <Tag tone="good">Done</Tag>
          ) : i === at ? (
            <Tag tone="now">You are here</Tag>
          ) : (
            <Tag>Next</Tag>
          )}
          <h3 className="mt-2.5 mb-2 font-display text-base font-semibold">
            {stage.title}
          </h3>
          <ul className="grid gap-1.5 text-[15px]">
            {stage.tasks.map(([label, ok]) => (
              <li
                key={label}
                className={`flex items-center gap-2.5 ${ok ? "" : "text-muted"}`}
              >
                {ok ? (
                  <Check
                    aria-hidden
                    className="size-4.5 text-forest"
                    strokeWidth={3}
                  />
                ) : (
                  <Circle aria-hidden className="size-4.5" />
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
