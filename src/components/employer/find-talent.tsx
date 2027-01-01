"use client";
import { useState } from "react";
import { EmptyPage } from "@/components/dashboard/empty-page";
import { Nothing, PageHead } from "@/components/dashboard/parts";
import { TalentFilters, TalentTable } from "@/components/talent/talent-table";
import { Button } from "@/components/ui/button";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { ListFilters } from "@/components/ui/list-filters";
import { QueryState } from "@/components/ui/query-state";
import { TableSkeleton } from "@/components/ui/skeleton";
import { useMyJobs } from "@/hooks/queries/use-hiring";
import { useMatchingTalent, useTalent } from "@/hooks/queries/use-talent";
import { isUuid, oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { availabilities } from "@/lib/format";
import type {
  Talent,
  TalentFilter,
  TalentMatchFilter,
} from "@/interfaces/talent.interface";
import { PersonPanel } from "./person-panel";

const everyone: TalentFilter = {
  q: "",
  occupation: "",
  lga: "",
  availability: "",
  page: 1,
  limit: 10,
};
/** Only for the numbers on the tabs. */
const countOnly = { page: 1, limit: 1 };

export function FindTalent() {
  const {
    filter: { tab, jobId, ...filter },
    change,
    reset,
    version,
  } = useUrlFilter<TalentFilter & TalentMatchFilter & { tab: "" | "all" }>(
    { tab: "", jobId: "", ...everyone },
    {
      tab: oneOf(["all"]),
      jobId: isUuid,
      availability: oneOf(Object.keys(availabilities)),
    },
    ["tab"],
  );
  const showAll = tab === "all";
  const { page, limit } = filter;
  const jobs = useMyJobs();
  const matches = useMatchingTalent({ jobId, page, limit }, !showAll);
  const all = useTalent(filter, showAll);
  const matchCount = useMatchingTalent({ jobId: "", ...countOnly }).data?.meta
    .total;
  const allCount = useTalent({ ...everyone, ...countOnly }).data?.meta.total;
  const [selected, setSelected] = useState<Talent | null>(null);
  const people = showAll ? all : matches;
  const open = jobs.data?.filter((j) => j.status === "OPEN") ?? [];

  return (
    <>
      <PageHead
        title="Find talent"
        intro="People you can invite, starting with those who have the skills your jobs ask for."
      />
      <FilterTabs
        value={tab}
        // The two tabs have different filters.
        onChange={(tab) => change({ ...everyone, jobId: "", tab })}
        tabs={[
          { value: "", label: "Fit my jobs", count: matchCount },
          { value: "all", label: "Everyone", count: allCount },
        ]}
      />
      {showAll ? (
        <TalentFilters
          key={`all${version}`}
          filter={filter}
          change={change}
          reset={reset}
        />
      ) : (
        open.length > 1 && (
          <ListFilters
            key={`fit${version}`}
            selects={[
              {
                label: "All open jobs",
                value: jobId,
                options: open.map((j) => [j.id, j.title]),
                onChange: (jobId) => change({ jobId }),
              },
            ]}
            onReset={reset}
          />
        )
      )}
      <QueryState
        queries={[people, jobs]}
        skeleton={<TableSkeleton rows={5} />}
      >
        {() =>
          people.data!.items.length ? (
            <TalentTable
              people={people.data!}
              skills={showAll ? undefined : "Skills that fit"}
              onView={setSelected}
              onPage={(page) => change({ page })}
            />
          ) : page > 1 ? (
            <EmptyPage page={page} onFirst={() => change({ page: 1 })} />
          ) : showAll ? (
            <Nothing>Nobody matches these filters.</Nothing>
          ) : (
            <div className="grid justify-items-start gap-3">
              <Nothing>
                {open.length
                  ? "Nobody else has the skills your open jobs ask for right now."
                  : "Post a job with the skills you need, and we will show who has them."}
              </Nothing>
              <Button
                type="button"
                variant="outline"
                onClick={() => change({ tab: "all" })}
              >
                See everyone
              </Button>
            </div>
          )
        }
      </QueryState>
      <PersonPanel person={selected} onClose={() => setSelected(null)} />
    </>
  );
}
