"use client";
import { PageHead } from "@/components/dashboard/parts";
import { ListFilters } from "@/components/ui/list-filters";
import { PeriodSelect } from "@/components/ui/period-select";
import { useAccounts } from "@/hooks/queries/use-directory";
import { useAuditLog } from "@/hooks/queries/use-reports";
import { isUuid, oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { activityKinds, describeAnyActivity } from "@/lib/activity";
import { formatMoment } from "@/lib/format";
import { allTime, isDay } from "@/lib/period";
import type { AccountFilter } from "@/interfaces/directory.interface";
import type { AuditFilter } from "@/interfaces/report.interface";
import { RecordPages } from "./record-pages";

const allStaff: AccountFilter = {
  group: "STAFF",
  q: "",
  page: 1,
  limit: 50,
};

/** Nothing here can be changed, so the rows have no actions. */
export function AuditLog() {
  const { filter, change, reset, version } = useUrlFilter<AuditFilter>(
    {
      action: "",
      actorId: "",
      ...allTime,
      page: 1,
      limit: 10,
    },
    {
      action: oneOf(activityKinds.map(([value]) => value)),
      actorId: isUuid,
      from: isDay,
      to: isDay,
    },
  );
  const staff = useAccounts(allStaff).data?.items ?? [];
  const entries = useAuditLog(filter);
  return (
    <>
      <PageHead
        title="Audit log"
        intro="Who did what, newest first. Nobody can change this list."
      />
      <ListFilters
        key={version}
        onReset={reset}
        selects={[
          {
            label: "All activity",
            value: filter.action,
            options: activityKinds,
            onChange: (action) => change({ action }),
          },
          {
            label: "Everyone",
            value: filter.actorId,
            options: staff.map((s) => [s.id, s.fullName]),
            onChange: (actorId) => change({ actorId }),
          },
        ]}
      >
        <PeriodSelect value={filter} onChange={change} />
      </ListFilters>
      <RecordPages
        query={entries}
        columns={["Person", "What they did", "When"]}
        empty={
          filter.action || filter.actorId || filter.from || filter.to
            ? "Nothing matches. Try fewer filters."
            : "Nothing here yet."
        }
        onPage={(page) => change({ page })}
        row={(entry) => ({
          cells: [
            entry.actor?.fullName ?? "The system",
            describeAnyActivity(entry.action),
            formatMoment(entry.createdAt),
          ],
        })}
      />
    </>
  );
}
