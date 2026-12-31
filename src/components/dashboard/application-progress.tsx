import { formatDate } from "@/lib/format";
import type {
  FundingApplication,
  FundingStatus,
} from "@/interfaces/funding.interface";

const steps: [label: string, statuses: FundingStatus[]][] = [
  ["Submitted", ["SUBMITTED"]],
  ["Under review", ["UNDER_REVIEW"]],
  ["Shortlisted", ["SHORTLISTED"]],
  ["Decision", ["APPROVED", "REJECTED"]],
];

/** `onDark` is for the green panel. */
export function ApplicationProgress({
  history,
  onDark = false,
}: Pick<FundingApplication, "history"> & { onDark?: boolean }) {
  const status = history.at(-1)?.status;
  const decided = status === "APPROVED" || status === "REJECTED";
  const faint = onDark ? "text-white/80" : "text-muted";
  return (
    <ol className="mt-6 grid gap-5 sm:grid-cols-4 sm:gap-2.5">
      {steps.map(([label, statuses]) => {
        const reached = history.find((h) => statuses.includes(h.status));
        const current = !!status && statuses.includes(status);
        const bar = current
          ? "border-gold"
          : reached
            ? onDark
              ? "border-white"
              : "border-forest"
            : onDark
              ? "border-white/30"
              : "border-rule";
        return (
          <li
            key={label}
            aria-current={current ? "step" : undefined}
            className={`border-l-4 pl-4 sm:border-t-4 sm:border-l-0 sm:pt-3 sm:pl-0 ${bar}`}
          >
            <p className={current || reached ? "font-semibold" : faint}>
              {label}
            </p>
            <p className={`text-sm ${faint}`}>
              {reached
                ? `${current && !decided ? "Since " : ""}${formatDate(reached.at)}`
                : decided
                  ? "Not needed"
                  : "Not yet"}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
