"use client";
import { useState } from "react";
import { EmptyPage } from "@/components/dashboard/empty-page";
import { Nothing, PageHead } from "@/components/dashboard/parts";
import { TalentFilters, TalentTable } from "@/components/talent/talent-table";
import { QueryState } from "@/components/ui/query-state";
import { TableSkeleton } from "@/components/ui/skeleton";
import { useTalent } from "@/hooks/queries/use-talent";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { availabilities } from "@/lib/format";
import type { Talent, TalentFilter } from "@/interfaces/talent.interface";
import { DiasporaPersonPanel } from "./diaspora-person-panel";

const everyone: TalentFilter = {
  q: "",
  occupation: "",
  lga: "",
  community: "",
  availability: "",
  page: 1,
  limit: 10,
};

export function FindPeople() {
  const { filter, change, reset, version } = useUrlFilter(everyone, {
    availability: oneOf(Object.keys(availabilities)),
  });
  const people = useTalent(filter);
  const [selected, setSelected] = useState<Talent | null>(null);
  return (
    <>
      <PageHead
        title="Find talent"
        intro="Skilled people across Ogoniland you can hire, advise or work with."
      />
      <TalentFilters
        key={version}
        filter={filter}
        change={change}
        reset={reset}
        withCommunity
      />
      <QueryState queries={[people]} skeleton={<TableSkeleton />}>
        {() =>
          people.data!.items.length ? (
            <TalentTable
              people={people.data!}
              onView={setSelected}
              onPage={(page) => change({ page })}
            />
          ) : filter.page > 1 ? (
            <EmptyPage page={filter.page} onFirst={() => change({ page: 1 })} />
          ) : (
            <Nothing>Nobody matches these filters.</Nothing>
          )
        }
      </QueryState>
      <DiasporaPersonPanel
        person={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
