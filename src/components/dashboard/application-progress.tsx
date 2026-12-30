import { formatDate } from "@/lib/format";
import type { FundingApplication, FundingStatus } from "@/interfaces/funding.interface";

const steps: [label: string, statuses: FundingStatus[]][] = [
  ["Submitted", ["SUBMITTED"]],
  ["Under review", ["UNDER_REVIEW"]],
  ["Shortlisted", ["SHORTLISTED"]],
  ["Decision", ["APPROVED", "REJECTED"]],
];

export function ApplicationProgress({ history }: Pick<FundingApplication, "history">) {
  const status = history.at(-1)?.status;
  return (
    <ol className="mt-7 grid gap-5 sm:grid-cols-4 sm:gap-2">
      {steps.map(([label, statuses]) => {
        const reached = history.find((h) => statuses.includes(h.status));
        const current = !!status && statuses.includes(status);
        const bar = current ? "border-gold" : reached ? "border-forest" : "border-rule";
        return (
          <li key={label} aria-current={current ? "step" : undefined} className={`border-l-4 pl-4 sm:border-t-4 sm:border-l-0 sm:pt-3 sm:pl-0 ${bar}`}>
            <p className={current || reached ? "font-semibold" : "text-muted"}>{label}</p>
            <p className="text-sm text-muted">{current ? `Now, since ${formatDate(reached!.at)}` : reached ? `Done ${formatDate(reached.at)}` : "Not yet"}</p>
          </li>
        );
      })}
    </ol>
  );
}
