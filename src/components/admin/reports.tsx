"use client";
import { applicationStatuses } from "@/components/dashboard/application-status";
import { Box, PageHead } from "@/components/dashboard/parts";
import { Button } from "@/components/ui/button";
import { ListFilters } from "@/components/ui/list-filters";
import { PeriodSelect } from "@/components/ui/period-select";
import { QueryState } from "@/components/ui/query-state";
import { DashboardSkeleton } from "@/components/ui/skeleton";
import { useLocations } from "@/hooks/queries/use-locations";
import { useReportSummary } from "@/hooks/queries/use-reports";
import { useUrlFilter } from "@/hooks/use-url-filter";
import { downloadCsv } from "@/lib/csv";
import { formatDate, today } from "@/lib/format";
import { sentStatuses } from "@/lib/funding-statuses";
import { allTime, isDay } from "@/lib/period";
import type {
  ReportFilter,
  ReportSummary,
} from "@/interfaces/report.interface";
import { CountBars, MonthColumns } from "./charts";
import { peopleByArea, peopleByRole, Totals } from "./report-parts";

const sections = (report: ReportSummary) => ({
  areas: peopleByArea(report),
  roles: peopleByRole(report),
  funding: sentStatuses.map((status) => ({
    label: applicationStatuses[status][0],
    count: report.applications[status],
  })),
  checks: [
    { label: "People", count: report.checks.person },
    { label: "Businesses", count: report.checks.business },
    ...(report.checks.employer === null
      ? []
      : [{ label: "Employers", count: report.checks.employer }]),
  ],
});

const describePeriod = ({ from, to }: ReportFilter) =>
  from || to
    ? [from && `from ${formatDate(from)}`, to && `to ${formatDate(to)}`]
        .filter(Boolean)
        .join(" ")
    : "all time";

/** The chart shows twelve months at most, so its title says when it leaves some out. */
function chartTitle({ from }: ReportFilter, months: { month: string }[]) {
  const all = from && months[0] && from.slice(0, 7) >= months[0].month;
  return all || !months.length
    ? "New registrations"
    : `New registrations, latest ${months.length} months`;
}

function download(report: ReportSummary, filter: ReportFilter) {
  const { areas, roles, funding, checks } = sections(report);
  downloadCsv(`ogoni-hr-report-${new Date().toLocaleDateString("en-CA")}.csv`, [
    ["Report", "Item", "Number"],
    ["Filter", "Period", describePeriod(filter)],
    ["Filter", "Area", filter.lga || "All areas"],
    ["Totals", "People", report.people],
    ["Totals", "Verified people", report.verified],
    ["Totals", "Businesses", report.businesses],
    ["Totals", "Open jobs now, all areas", report.openJobs],
    ["Totals", "Funding approved (naira)", report.fundingApproved],
    ...report.registrationsByMonth.map((m) => [
      "New registrations",
      m.month,
      m.count,
    ]),
    ...(
      [
        ["People by area", areas],
        ["People by role", roles],
        ["Funding applications", funding],
        ["Waiting for a check now", checks],
      ] as const
    ).flatMap(([title, rows]) => rows.map((r) => [title, r.label, r.count])),
  ]);
}

export function Reports() {
  const { filter, change, reset, version } = useUrlFilter<ReportFilter>(
    { ...allTime, lga: "" },
    { from: isDay, to: isDay },
  );
  const summary = useReportSummary(filter);
  const locations = useLocations().data ?? [];
  return (
    <>
      <PageHead title="Reports" intro={`The numbers as of ${today()}.`}>
        <Button
          type="button"
          variant="outline"
          // While a new filter loads, the old numbers are still on the screen.
          disabled={!summary.data || summary.isPlaceholderData}
          onClick={() => summary.data && download(summary.data, filter)}
        >
          Download as CSV
        </Button>
      </PageHead>
      <div className="grid gap-2.5">
        <ListFilters
          key={version}
          onReset={reset}
          selects={[
            {
              label: "All areas",
              value: filter.lga,
              options: locations.map(({ name }) => [name, name]),
              onChange: (lga) => change({ lga }),
            },
          ]}
        >
          <PeriodSelect value={filter} onChange={change} />
        </ListFilters>
        {reset && (
          <p className="text-sm text-muted">
            Open jobs are always for today and all areas. Records waiting for a
            check are always for today.
          </p>
        )}
      </div>
      <QueryState queries={[summary]} skeleton={<DashboardSkeleton />}>
        {() => {
          const report = summary.data!;
          const { areas, roles, funding, checks } = sections(report);
          return (
            <div
              aria-busy={summary.isPlaceholderData}
              className="grid gap-7 transition-opacity aria-busy:opacity-60"
            >
              <Totals report={report} />
              <Box title={chartTitle(filter, report.registrationsByMonth)}>
                <MonthColumns rows={report.registrationsByMonth} />
              </Box>
              <div className="grid items-start gap-4.5 md:grid-cols-2">
                {!filter.lga && (
                  <Box title="People by area">
                    <CountBars rows={areas} />
                  </Box>
                )}
                <Box title="People by role">
                  <CountBars rows={roles} />
                </Box>
                <Box
                  title="Funding applications"
                  href="/admin/applications"
                  link="Open list"
                >
                  <CountBars rows={funding} />
                </Box>
                <Box
                  title="Waiting for a check"
                  href="/admin/verify"
                  link="Open list"
                >
                  <CountBars rows={checks} />
                </Box>
              </div>
            </div>
          );
        }}
      </QueryState>
    </>
  );
}
