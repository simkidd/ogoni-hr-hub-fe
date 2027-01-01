"use client";
import { useState } from "react";
import { PageButtons } from "@/components/dashboard/page-buttons";
import { Nothing, PageHead } from "@/components/dashboard/parts";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { ListFilters } from "@/components/ui/list-filters";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { TableSkeleton } from "@/components/ui/skeleton";
import { useMyJobs } from "@/hooks/queries/use-hiring";
import {
  useMatchingTalent,
  useTalent,
  useTalentFilterOptions,
} from "@/hooks/queries/use-talent";
import { isUuid, oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { availabilities, placeOf, years } from "@/lib/format";
import type {
  Availability,
  MatchingTalent,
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
const isMatch = (p: Talent | MatchingTalent): p is MatchingTalent =>
  "matchingSkills" in p;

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
  const options = useTalentFilterOptions().data;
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
        <ListFilters
          key={`all${version}`}
          search={{
            label: "First name, skill or place",
            value: filter.q,
            onSearch: (q) => change({ q }),
          }}
          selects={[
            {
              label: "All occupations",
              value: filter.occupation,
              options: options?.occupations.map((o) => [o, o]) ?? [],
              onChange: (occupation) => change({ occupation }),
            },
            {
              label: "All LGAs",
              value: filter.lga,
              options: options?.lgas.map((l) => [l, l]) ?? [],
              onChange: (lga) => change({ lga }),
            },
            {
              label: "Any availability",
              value: filter.availability,
              options: Object.entries(availabilities),
              onChange: (value) =>
                change({ availability: value as Availability | "" }),
            },
          ]}
          onReset={reset}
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
            <RecordTable
              columns={[
                "Name",
                "Occupation",
                "Place",
                "Experience",
                showAll ? "Skills" : "Skills that fit",
                "Availability",
              ]}
              rows={people.data!.items.map((p: Talent | MatchingTalent) => ({
                id: p.id,
                cells: [
                  <>
                    {p.name}
                    <VerifiedBadge status={p.verification} />
                  </>,
                  p.occupation,
                  placeOf(p),
                  p.yearsExperience !== null && years(p.yearsExperience),
                  (isMatch(p) ? p.matchingSkills : p.skills)
                    .slice(0, 2)
                    .join(", "),
                  availabilities[p.availability],
                ],
                actions: (
                  <Button
                    type="button"
                    variant="outline"
                    aria-label={`View ${p.name}`}
                    onClick={() => setSelected(p)}
                  >
                    View
                  </Button>
                ),
              }))}
              footer={
                <PageButtons
                  meta={people.data!.meta}
                  onPage={(page) => change({ page })}
                />
              }
            />
          ) : page > 1 ? (
            <div className="grid justify-items-start gap-3">
              <Nothing>There is nothing on page {page}.</Nothing>
              <Button
                type="button"
                variant="outline"
                onClick={() => change({ page: 1 })}
              >
                Go to page 1
              </Button>
            </div>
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
