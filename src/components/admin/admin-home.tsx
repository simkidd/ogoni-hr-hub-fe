"use client";
import { useState } from "react";
import { Box, Initials, PageHead, Tag } from "@/components/dashboard/parts";
import { WorkCards } from "@/components/dashboard/work-cards";
import { openApplications, sum } from "@/components/layout/staff-menu";
import { Button } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { DashboardSkeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import {
  useActivity,
  useReportSummary,
  useWaitingWork,
} from "@/hooks/queries/use-reports";
import { useVerifications } from "@/hooks/queries/use-verifications";
import { describeActivity } from "@/lib/activity";
import {
  formatMoment,
  formatWait,
  greeting,
  joined,
  placeOf,
  today,
} from "@/lib/format";
import type { VerificationItem } from "@/interfaces/verification.interface";
import { CountBars, MonthColumns } from "./charts";
import { peopleByArea, peopleByRole, Totals } from "./report-parts";
import { kinds, RecordPanel, waitingRef } from "./review-panel";

export function AdminHome() {
  const { data: user } = useCurrentUser();
  const waiting = useWaitingWork();
  const summary = useReportSummary();
  const queue = useVerifications({ type: "", page: 1, limit: 4 });
  const activity = useActivity();
  return (
    <QueryState
      queries={[waiting, summary, queue, activity]}
      skeleton={<DashboardSkeleton />}
    >
      {() => {
        const work = waiting.data!;
        const applications = work.applications!;
        const duplicates = work.possibleDuplicates!;
        const toVerify = sum(work.verifications);
        const total = toVerify + openApplications(work) + duplicates;
        const report = summary.data!;
        const oldest = queue.data!.items[0];
        const news = activity
          .data!.items.flatMap((entry) => {
            const text = describeActivity(entry.action);
            return text ? [{ ...entry, text }] : [];
          })
          .slice(0, 4);
        return (
          <>
            <PageHead
              title={`${greeting()}, ${user?.fullName.split(" ")[0]}`}
              intro={`${today()}. ${total ? `${total} ${total === 1 ? "thing needs" : "things need"} action.` : "Nothing is waiting."}`}
            />
            <WorkCards
              cards={[
                {
                  label: "To verify",
                  count: toVerify,
                  text: oldest
                    ? `Oldest waiting ${formatWait(oldest.since).toLowerCase()}`
                    : "Nobody is waiting",
                  href: "/admin/verify",
                },
                {
                  label: "New applications",
                  count: applications.SUBMITTED,
                  text: "Funding, not opened yet",
                  href: "/admin/applications?status=SUBMITTED",
                },
                {
                  label: "In review",
                  count: applications.UNDER_REVIEW + applications.SHORTLISTED,
                  text: "Funding, needs a decision",
                  href: "/admin/applications?status=UNDER_REVIEW",
                },
                {
                  label: "Possible duplicates",
                  count: duplicates,
                  text: "From the summit list",
                  href: "/admin/summit?status=POSSIBLE_DUPLICATE",
                },
              ]}
            />
            <Totals report={report} />
            <div className="grid items-start gap-4.5 xl:grid-cols-[minmax(0,1fr)_330px]">
              <div className="grid gap-4.5">
                <LongestWaiting items={queue.data!.items} total={toVerify} />
                <Box
                  title="New registrations"
                  href="/admin/reports"
                  link="Open reports"
                >
                  <MonthColumns rows={report.registrationsByMonth} />
                </Box>
              </div>
              <div className="grid gap-4.5 max-xl:md:grid-cols-2">
                <Box title="People by area">
                  <CountBars rows={peopleByArea(report)} />
                </Box>
                <Box title="People by role">
                  <CountBars rows={peopleByRole(report)} />
                </Box>
                <Box
                  title="Latest activity"
                  href="/admin/audit"
                  link="Audit log"
                >
                  {news.length ? (
                    <ul className="-my-2.5 divide-y divide-line">
                      {news.map((n) => (
                        <li key={n.id} className="py-2.5">
                          <p className="text-[15px]">
                            {n.actor?.fullName ?? "The system"} {n.text}
                          </p>
                          <p className="text-[13px] text-muted">
                            {formatMoment(n.createdAt)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted">Nothing yet.</p>
                  )}
                </Box>
              </div>
            </div>
          </>
        );
      }}
    </QueryState>
  );
}

function LongestWaiting({
  items,
  total,
}: {
  items: VerificationItem[];
  total: number;
}) {
  const [selected, setSelected] = useState<VerificationItem | null>(null);
  return (
    <Box
      title="Waiting longest"
      href="/admin/verify"
      link={total ? `See all ${total}` : "Open list"}
    >
      {!items.length && (
        <p className="text-muted">Nobody is waiting for a check.</p>
      )}
      <ul className="-my-3 divide-y divide-line empty:hidden">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3.5 py-3">
            <Initials name={item.name} />
            <div className="min-w-0 flex-1">
              <h3 className="text-[15px] font-semibold">{item.name}</h3>
              <p className="text-sm text-muted">
                {joined(", ", item.kind, placeOf(item))}
                <span className="sm:hidden">
                  <br />
                  {formatWait(item.since)}
                </span>
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3.5 max-sm:hidden">
              <Tag>{kinds[item.type]}</Tag>
              <span className="min-w-14 text-right text-sm text-muted">
                {formatWait(item.since)}
              </span>
            </div>
            <Button
              type="button"
              variant="outline"

              aria-label={`Check ${item.name}`}
              onClick={() => setSelected(item)}
            >
              Check
            </Button>
          </li>
        ))}
      </ul>
      <RecordPanel
        record={selected && waitingRef(selected)}
        onClose={() => setSelected(null)}
      />
    </Box>
  );
}
