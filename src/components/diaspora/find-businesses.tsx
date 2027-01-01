"use client";
import { useState } from "react";
import { EmptyPage } from "@/components/dashboard/empty-page";
import { PageButtons } from "@/components/dashboard/page-buttons";
import { Nothing, PageHead } from "@/components/dashboard/parts";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { communitiesIn } from "@/components/talent/talent-table";
import { Button } from "@/components/ui/button";
import { ListFilters } from "@/components/ui/list-filters";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { TableSkeleton } from "@/components/ui/skeleton";
import {
  useBusinesses,
  useBusinessFilterOptions,
} from "@/hooks/queries/use-businesses";
import { useUrlFilter } from "@/hooks/use-url-filter";
import { formatNumber, placeOf, years } from "@/lib/format";
import type { Business, BusinessFilter } from "@/interfaces/business.interface";
import { BusinessPanel } from "./business-panel";

const everything: BusinessFilter = {
  q: "",
  category: "",
  lga: "",
  community: "",
  page: 1,
  limit: 10,
};

export function FindBusinesses() {
  const { filter, change, reset, version } = useUrlFilter(everything);
  const businesses = useBusinesses(filter);
  const options = useBusinessFilterOptions().data;
  const [selected, setSelected] = useState<Business | null>(null);
  return (
    <>
      <PageHead
        title="Businesses"
        intro="Businesses in Ogoniland you can buy from, advise or support."
      />
      <ListFilters
        key={version}
        search={{
          label: "Business, product or place",
          value: filter.q,
          onSearch: (q) => change({ q }),
        }}
        selects={[
          {
            label: "All categories",
            value: filter.category,
            options: options?.categories.map((c) => [c, c]) ?? [],
            onChange: (category) => change({ category }),
          },
          {
            label: "All LGAs",
            value: filter.lga,
            options: [...new Set(options?.communities.map((c) => c.lga))]
              .sort()
              .map((l) => [l, l]),
            // A community belongs to one LGA.
            onChange: (lga) => change({ lga, community: "" }),
          },
          {
            label: "All communities",
            value: filter.community,
            options: communitiesIn(
              options?.communities,
              filter.lga,
              filter.community,
            ),
            onChange: (community) => change({ community }),
          },
        ]}
        onReset={reset}
      />
      <QueryState queries={[businesses]} skeleton={<TableSkeleton />}>
        {() =>
          businesses.data!.items.length ? (
            <RecordTable
              columns={["Name", "Category", "Place", "People", "Running for"]}
              rows={businesses.data!.items.map((b) => ({
                id: b.id,
                cells: [
                  <>
                    {b.name}
                    <VerifiedBadge status={b.verification} />
                  </>,
                  b.category,
                  placeOf(b),
                  b.employeeCount !== null && (
                    <>
                      {formatNumber(b.employeeCount)}
                      <span className="sm:hidden"> people employed</span>
                    </>
                  ),
                  b.yearsOperating !== null && years(b.yearsOperating),
                ],
                actions: (
                  <Button
                    type="button"
                    variant="outline"
                    aria-label={`View ${b.name}`}
                    onClick={() => setSelected(b)}
                  >
                    View
                  </Button>
                ),
              }))}
              footer={
                <PageButtons
                  meta={businesses.data!.meta}
                  onPage={(page) => change({ page })}
                />
              }
            />
          ) : filter.page > 1 ? (
            <EmptyPage page={filter.page} onFirst={() => change({ page: 1 })} />
          ) : (
            <Nothing>No businesses match these filters.</Nothing>
          )
        }
      </QueryState>
      <BusinessPanel business={selected} onClose={() => setSelected(null)} />
    </>
  );
}
