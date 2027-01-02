import Link from "next/link";
import { card } from "@/components/dashboard/parts";
import { Logo } from "@/components/layout/logo";
import { textLink } from "@/components/site/section";
import { TooltipProvider } from "@/components/ui/tooltip";
import { formatDate, formatNaira, joined } from "@/lib/format";
import type {
  FundingApplication,
  FundingProgramme,
} from "@/interfaces/funding.interface";

export const steps = ["business", "money", "documents", "check"] as const;
export type Step = (typeof steps)[number];
const names: Record<Step, string> = {
  business: "Your business",
  money: "The money",
  documents: "Documents",
  check: "Check and send",
};

export const stepHref = (id: string, step: Step) =>
  `/applications/${id}?step=${step}`;

/** The steps that have everything they need. */
export const finished = (
  a: Pick<FundingApplication, "amountRequested" | "purpose" | "programme"> & {
    documents: { type: string }[];
  },
): Step[] => [
  "business",
  ...(a.amountRequested && a.purpose ? (["money"] as const) : []),
  ...(missingDocuments(a).length ? [] : (["documents"] as const)),
];

export const missingDocuments = ({
  programme,
  documents,
}: Pick<FundingApplication, "programme"> & {
  documents: { type: string }[];
}) =>
  programme.requiredDocuments.filter(
    (type) => !documents.some((d) => d.type === type),
  );

/** The page around the form: no menu, so people finish what they started. */
export const ApplyShell = ({
  exit,
  children,
}: {
  exit: React.ReactNode;
  children: React.ReactNode;
}) => (
  <TooltipProvider>
    <div className="dashboard">
      <header className="border-b border-rule bg-white">
        <div className="flex min-h-16 items-center justify-between gap-4 px-3.5 text-[15px] min-[801px]:px-6">
          <Logo />
          {exit}
        </div>
      </header>
      <main className="page !max-w-[1060px]">{children}</main>
    </div>
  </TooltipProvider>
);

/** One step of an application, with the progress above it and the programme beside it. */
export function ApplyStep({
  step,
  programme: p,
  draft,
  done = [],
  exit,
  children,
}: {
  step: Step;
  programme: FundingProgramme;
  /** Missing until the first step is saved. */
  draft?: { id: string; reference: string };
  done?: Step[];
  exit: React.ReactNode;
  children: React.ReactNode;
}) {
  const at = steps.indexOf(step);
  return (
    <ApplyShell exit={exit}>
      <div>
        <h1 className="font-display text-[28px] leading-tight font-bold tracking-[-0.03em] sm:text-4xl">
          {p.name}
        </h1>
        <p className="mt-1.5 text-muted">
          {joined(". ", p.sponsor, draft && `Application ${draft.reference}`)}
        </p>
      </div>
      <nav aria-label="Steps">
        <ol className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
          {steps.map((s) => {
            const here = s === step;
            const ok = done.includes(s);
            const name = draft ? (
              <Link
                href={stepHref(draft.id, s)}
                className="font-semibold hover:text-forest hover:underline"
              >
                {names[s]}
              </Link>
            ) : (
              <span className="font-semibold">{names[s]}</span>
            );
            return (
              <li
                key={s}
                aria-current={here ? "step" : undefined}
                className={`border-t-4 text-[15px] sm:pt-2.5 ${here ? "border-gold" : ok ? "border-forest" : "border-rule"}`}
              >
                <div className="max-sm:sr-only">
                  {name}
                  <p className="text-sm text-muted">
                    {here ? "You are here" : ok ? "Done" : "Not done yet"}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-2.5 text-sm text-muted sm:hidden">
          Step {at + 1} of 4. Up to {formatNaira(p.maxAmount)}.{" "}
          {p.closesAt ? `Closes ${formatDate(p.closesAt)}.` : "Open all year."}
        </p>
      </nav>
      <div className="grid items-start gap-4.5 lg:grid-cols-[minmax(0,1fr)_300px]">
        {children}
        <Programme programme={p} />
      </div>
    </ApplyShell>
  );
}

const Programme = ({ programme: p }: { programme: FundingProgramme }) => (
  <aside
    aria-label="About this programme"
    className="rounded bg-forest p-5 text-white"
  >
    <p className="text-sm text-white/85">You can ask for up to</p>
    <p className="mt-0.5 font-display text-[28px] leading-tight font-semibold tracking-[-0.02em]">
      {formatNaira(p.maxAmount)}
    </p>
    <dl className="mt-4 divide-y divide-white/25 border-t border-white/25 text-[15px]">
      {(
        [
          ["Closes", p.closesAt ? formatDate(p.closesAt) : "Open all year"],
          [
            "Type",
            p.type === "GRANT"
              ? "Grant, you do not pay it back"
              : "Loan, you pay it back",
          ],
          ["What it supports", p.supports],
          ["Who can apply", p.eligibility],
        ] as const
      ).map(([label, value]) => (
        <div key={label} className="py-2.5 last:pb-0">
          <dt className="text-sm text-white/85">{label}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  </aside>
);

/** The white card that holds one step. */
export const StepCard = ({
  title,
  text,
  children,
}: {
  title: string;
  text?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <section className={`${card} min-w-0 p-5 sm:p-6`}>
    <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">
      {title}
    </h2>
    {text && <p className="mt-1 text-[15px] text-muted">{text}</p>}
    {children}
  </section>
);

export const StepButtons = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-6 flex justify-between gap-2.5 border-t border-line pt-5 *:only:ml-auto">
    {children}
  </div>
);

export const CloseLink = ({ href }: { href: string }) => (
  <Link href={href} className={textLink}>
    Close
  </Link>
);
