import type { Metadata } from "next";
import { FilterBar } from "@/components/site/filter-bar";
import { Pager } from "@/components/site/pager";
import { NoResults } from "@/components/site/record-list";
import { PageBanner, Section } from "@/components/site/section";
import { TalentCard } from "@/components/site/talent-card";
import { availabilities } from "@/lib/format";
import { publicApi } from "@/lib/public-api";
import { asOptions, readPage, readParam, type SearchParams } from "@/lib/search-params";
import type { Talent } from "@/interfaces/talent.interface";

export const metadata: Metadata = { title: "Find Talent" };

export default async function TalentPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const { occupations, lgas } = await publicApi.get<{ occupations: string[]; lgas: string[] }>("/talent/filters");
  const q = readParam(params, "q");
  const occupation = readParam(params, "occupation", occupations);
  const lga = readParam(params, "lga", lgas);
  const availability = readParam(params, "availability", Object.keys(availabilities));

  const filters = { q, occupation, lga, availability };
  const { items: results, meta } = await publicApi.page<Talent>("/talent", { ...filters, page: readPage(params) });

  return (
    <>
      <PageBanner title="Find Talent" intro="Skilled people and professionals from across Ogoniland." />
      <Section>
        <FilterBar
          search={{ label: "Search by skill, trade or name", value: q }}
          filters={[
            { name: "occupation", label: "All occupations", value: occupation, options: asOptions(occupations) },
            { name: "lga", label: "All LGAs", value: lga, options: asOptions(lgas) },
            { name: "availability", label: "Any availability", value: availability, options: Object.entries(availabilities).map(([value, label]) => ({ value, label })) },
          ]}
        />
        <p role="status" className="mb-6 text-sm text-muted">{meta.total} {meta.total === 1 ? "person" : "people"}</p>
        {results.length
          ? <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 lg:grid-cols-4">{results.map((p) => <TalentCard key={p.id} person={p} />)}</ul>
          : <NoResults hint="Try another occupation or LGA." clearHref="/talent" />}
        <Pager path="/talent" params={filters} meta={meta} />
      </Section>
    </>
  );
}
