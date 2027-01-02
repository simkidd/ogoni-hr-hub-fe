"use client";
import Link from "next/link";
import { useState } from "react";
import { Facts } from "@/components/dashboard/record-parts";
import { textLink } from "@/components/site/section";
import { Button, ButtonLink } from "@/components/ui/button";
import { useApplicant } from "@/hooks/use-applicant";
import { documentTypes, formatNaira, joined, years } from "@/lib/format";
import type {
  ApplicationRecord,
  FundingProgramme,
} from "@/interfaces/funding.interface";
import type { Verification } from "@/interfaces/verification.interface";
import {
  missingDocuments,
  StepButtons,
  StepCard,
  stepHref,
  type Step,
} from "./apply-page";

const unverified: Record<
  Exclude<Verification, "VERIFIED">,
  (name: string) => string
> = {
  PENDING: (name) =>
    `An officer must verify ${name} first. Your draft is saved, so you can come back and send it after that.`,
  CHANGES_REQUESTED: (name) =>
    `An officer asked for changes to ${name}. Ask at your community centre what to change, then save it again.`,
  REJECTED: (name) =>
    `${name} was not approved, so this cannot be sent. Your community centre can tell you why.`,
};

/** Everything on one page, and what is still missing. */
export function CheckStep({
  draft: a,
  programme,
  pending,
  onSend,
}: {
  draft: ApplicationRecord;
  programme: FundingProgramme;
  pending: boolean;
  onSend: () => void;
}) {
  const { noun } = useApplicant();
  const [agreed, setAgreed] = useState(false);
  const [asked, setAsked] = useState(false);
  const { business: b } = a;
  const missing = missingDocuments(a);
  const verification = b.verificationStatus;

  const todo: { text: string; step?: Step; href?: string; label?: string }[] = [
    ...(programme.status !== "OPEN"
      ? [{ text: "This programme is not taking applications right now." }]
      : []),
    ...(!a.amountRequested
      ? [
          {
            text: "Enter the amount you need.",
            step: "money" as const,
            label: "Add it",
          },
        ]
      : a.amountRequested > programme.maxAmount
        ? [
            {
              text: `Ask for ${formatNaira(programme.maxAmount)} or less.`,
              step: "money" as const,
              label: "Change it",
            },
          ]
        : []),
    ...(!a.purpose
      ? [
          {
            text: "Say how you will use the money.",
            step: "money" as const,
            label: "Add it",
          },
        ]
      : []),
    ...missing.map((type) => ({
      text: `Add this document: ${documentTypes[type].toLowerCase().replace(/\bid\b/, "ID")}.`,
      step: "documents" as const,
      label: "Add it",
    })),
    ...(verification === "VERIFIED"
      ? []
      : [
          {
            text: unverified[verification](b.name),
            ...(verification !== "PENDING" && {
              href: "/centres",
              label: "Find a centre",
            }),
          },
        ]),
  ];

  return (
    <StepCard
      title="Check and send"
      text="You cannot change the application after you send it."
    >
      {todo.length > 0 && (
        <section
          aria-label="Before you can send"
          className="mt-5 rounded border border-gold bg-[#fdf6e6] p-4 text-[15px] sm:px-5"
        >
          <h3 className="font-semibold">Before you can send</h3>
          <ul className="mt-1.5 grid list-disc gap-1.5 pl-5">
            {todo.map(({ text, step, href, label }) => (
              <li key={text}>
                {text}{" "}
                {(step || href) && (
                  <Link
                    href={step ? stepHref(a.id, step) : href!}
                    className={textLink}
                  >
                    {label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="mt-4 divide-y divide-line border-y border-line">
        <Answers
          title={noun === "trade" ? "Your trade" : "Your business"}
          href={stepHref(a.id, "business")}
          rows={[
            ["Name", joined(", ", b.name, b.category)],
            [
              "Running for",
              b.yearsOperating === null ? "Not added" : years(b.yearsOperating),
            ],
            ["People employed", b.employeeCount?.toString() ?? "Not added"],
          ]}
        />
        <Answers
          title="The money"
          href={stepHref(a.id, "money")}
          rows={[
            [
              "Amount",
              a.amountRequested ? formatNaira(a.amountRequested) : "Not added",
            ],
            [
              "Use",
              <span key="use" className="whitespace-pre-line">
                {a.purpose ?? "Not added"}
              </span>,
            ],
          ]}
        />
        {programme.requiredDocuments.length > 0 && (
          <Answers
            title="Documents"
            href={stepHref(a.id, "documents")}
            rows={a.programme.requiredDocuments.map((type) => [
              documentTypes[type],
              a.documents.find((d) => d.type === type)?.fileName ?? "Not added",
            ])}
          />
        )}
      </div>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setAsked(true);
          if (agreed) onSend();
        }}
      >
        {!todo.length && (
          <div className="mt-5">
            <label className="flex items-start gap-3 text-[15px]">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                aria-invalid={asked && !agreed}
                className="mt-0.5 size-5 shrink-0 accent-forest"
              />
              These details are true, and the reviewer may contact me about
              them.
            </label>
            {asked && !agreed && (
              <p role="alert" className="mt-1.5 text-xs text-red-700">
                Tick this box to send your application.
              </p>
            )}
          </div>
        )}
        <StepButtons>
          <ButtonLink href={stepHref(a.id, "documents")} variant="outline">
            Back
          </ButtonLink>
          <Button disabled={todo.length > 0} pending={pending}>
            Send application
          </Button>
        </StepButtons>
      </form>
    </StepCard>
  );
}

const Answers = ({
  title,
  href,
  rows,
}: {
  title: string;
  href: string;
  rows: [label: string, value: React.ReactNode][];
}) => (
  <section className="py-4 text-[15px]">
    <div className="mb-2 flex items-baseline justify-between gap-4">
      <h3 className="font-display text-base font-semibold">{title}</h3>
      <Link
        href={href}
        aria-label={`Change: ${title}`}
        className={`${textLink} shrink-0`}
      >
        Change
      </Link>
    </div>
    <Facts rows={rows} />
  </section>
);
