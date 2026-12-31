import Link from "next/link";
import { card } from "@/components/dashboard/parts";
import { textLink } from "@/components/site/section";
import { formatNaira, formatNumber } from "@/lib/format";
import { memberLabels } from "@/lib/roles";
import type { ReportSummary } from "@/interfaces/report.interface";

export function Box({
  title,
  href,
  link,
  children,
}: {
  title: string;
  href?: string;
  link?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`${card} min-w-0 p-5`}>
      <div className="mb-3.5 flex items-baseline justify-between gap-4">
        <h2 className="font-display text-[19px] font-semibold tracking-[-0.02em]">
          {title}
        </h2>
        {href && (
          <Link href={href} className={`${textLink} shrink-0 text-[15px]`}>
            {link}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export function Totals({ report }: { report: ReportSummary }) {
  const totals: [string, string][] = [
    [formatNumber(report.people), "People"],
    [formatNumber(report.verified), "Verified people"],
    [formatNumber(report.businesses), "Businesses"],
    [formatNumber(report.openJobs), "Open jobs"],
    [formatNaira(report.fundingApproved), "Funding approved"],
  ];
  return (
    <dl
      className={`${card} grid grid-cols-2 gap-y-4 py-4 sm:grid-cols-3 xl:grid-cols-5`}
    >
      {totals.map(([value, label]) => (
        <div
          key={label}
          className="flex flex-col-reverse justify-end border-l border-line px-5 max-sm:odd:border-l-0 sm:max-xl:[&:nth-child(3n+1)]:border-l-0 xl:first:border-l-0"
        >
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="font-display text-[25px] leading-snug font-semibold tracking-[-0.02em] text-forest">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

type Counts = { label: string; count: number }[];
const mostFirst = (rows: Counts) => rows.sort((a, b) => b.count - a.count);

export const peopleByArea = ({ byLga }: ReportSummary) =>
  mostFirst(byLga.map(({ lga, count }) => ({ label: lga, count })));
export const peopleByRole = ({ byRole }: ReportSummary) =>
  mostFirst(
    byRole.map(({ role, count }) => ({
      label: memberLabels[role] ?? role,
      count,
    })),
  );
