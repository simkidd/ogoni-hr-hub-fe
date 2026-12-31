"use client";
import { useState } from "react";
import { PageHead, Tag } from "@/components/dashboard/parts";
import { Button } from "@/components/ui/button";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { ListFilters } from "@/components/ui/list-filters";
import { useLocations } from "@/hooks/queries/use-locations";
import { useWaitingWork } from "@/hooks/queries/use-reports";
import { useVerifications } from "@/hooks/queries/use-verifications";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { formatWait, placeOf } from "@/lib/format";
import type {
  QueueFilter,
  VerificationItem,
} from "@/interfaces/verification.interface";
import { sum } from "@/components/layout/staff-menu";
import { RecordPages } from "./record-pages";
import { kinds, RecordPanel, waitingRef } from "./review-panel";

export function VerificationQueue() {
  const { filter, change, reset, version } = useUrlFilter<QueueFilter>(
    {
      type: "",
      q: "",
      lga: "",
      page: 1,
      limit: 10,
    },
    { type: oneOf(Object.keys(kinds)) },
    ["type"],
  );
  const [selected, setSelected] = useState<VerificationItem | null>(null);
  const queue = useVerifications(filter);
  const locations = useLocations().data ?? [];
  const counts = useWaitingWork().data?.verifications;
  return (
    <>
      <PageHead
        title="To verify"
        intro="People, businesses and employers waiting for a check, oldest first."
      />
      <FilterTabs
        value={filter.type}
        onChange={(type) =>
          change({ type, ...(type === "employer" && { lga: "" }) })
        }
        tabs={[
          { value: "", label: "All", count: counts ? sum(counts) : undefined },
          { value: "person", label: "People", count: counts?.person },
          { value: "business", label: "Businesses", count: counts?.business },
          { value: "employer", label: "Employers", count: counts?.employer },
        ]}
      />
      <ListFilters
        key={version}
        onReset={reset}
        search={{
          label: "Name, phone or email",
          value: filter.q ?? "",
          onSearch: (q) => change({ q }),
        }}
        // Employers have no area.
        selects={
          filter.type === "employer"
            ? []
            : [
                {
                  label: "All areas",
                  value: filter.lga ?? "",
                  options: locations.map(({ name }) => [name, name]),
                  onChange: (lga) => change({ lga }),
                },
              ]
        }
      />
      <RecordPages
        query={queue}
        columns={["Name", "Type", "Work", "Place", "Waiting"]}
        empty={
          filter.q || filter.lga
            ? "Nothing matches. Try fewer filters."
            : "Nothing is waiting here. New records appear by themselves."
        }
        onPage={(page) => change({ page })}
        row={(item) => ({
          cells: [
            item.name,
            kinds[item.type],
            item.kind,
            placeOf(item),
            <>
              {formatWait(item.since)}
              {!item.canReview && (
                <span className="ml-2.5">
                  <Tag>Another officer must check</Tag>
                </span>
              )}
            </>,
          ],
          actions: (
            <Button
              type="button"
              variant="outline"

              aria-label={`Check ${item.name}`}
              onClick={() => setSelected(item)}
            >
              Check
            </Button>
          ),
        })}
      />
      <RecordPanel
        record={selected && waitingRef(selected)}
        onClose={() => {
          setSelected(null);
          // The last record on a page may be gone after a decision.
          if (queue.data?.items.length === 1 && filter.page > 1)
            change({ page: filter.page - 1 });
        }}
      />
    </>
  );
}
