import type { Metadata } from "next";
import Link from "next/link";
import { FilterBar } from "@/components/site/filter-bar";
import { Pager } from "@/components/site/pager";
import { Photo } from "@/components/site/photo";
import { NoResults } from "@/components/site/record-list";
import { PageBanner, Section, textLink } from "@/components/site/section";
import { LinkSpinner } from "@/components/ui/spinner";
import { joined, placeOf } from "@/lib/format";
import { publicApi } from "@/lib/public-api";
import { asOptions, readPage, readParam, type SearchParams } from "@/lib/search-params";
import type { Business } from "@/interfaces/business.interface";

export const metadata: Metadata = { title: "Business Directory" };

export default async function BusinessesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const { categories, communities: places } = await publicApi.get<{ categories: string[]; communities: { name: string; lga: string }[] }>("/businesses/filters");
  const lgas = [...new Set(places.map((p) => p.lga))].sort();
  const q = readParam(params, "q");
  const category = readParam(params, "category", categories);
  const lga = readParam(params, "lga", lgas);
  // Only offer communities inside the chosen LGA.
  const communities = places.filter((p) => !lga || p.lga === lga).map((p) => p.name);
  const community = readParam(params, "community", communities);

  const filters = { q, category, lga, community };
  const { items: results, meta } = await publicApi.page<Business>("/businesses", { ...filters, page: readPage(params) });

  return (
    <>
      <PageBanner title="Business Directory" intro="Find Ogoni-owned businesses and send an enquiry." />
      <Section>
        <FilterBar
          search={{ label: "Search businesses", value: q }}
          filters={[
            { name: "category", label: "All categories", value: category, options: asOptions(categories) },
            { name: "lga", label: "All LGAs", value: lga, options: asOptions(lgas) },
            { name: "community", label: "All communities", value: community, options: asOptions(communities) },
          ]}
        />
        <p role="status" className="mb-6 text-sm text-muted">{meta.total} {meta.total === 1 ? "business" : "businesses"}</p>
        {results.length ? (
          <ul className="grid gap-x-8 lg:grid-cols-2">
            {results.map((b) => (
              <li key={b.id} className="flex items-center gap-4 border-t border-rule py-5">
                <Photo label="Logo" className="size-28 shrink-0 sm:size-[140px]" />
                <div>
                  <h2 className="font-display text-[21px] font-semibold tracking-[-0.01em]">{b.name}</h2>
                  <p className="mt-0.5 text-muted">{joined(", ", b.category, placeOf(b))}</p>
                  <Link href={`/businesses/${b.id}`} aria-label={`View business: ${b.name}`} className={`${textLink} mt-1 inline-block`}>View business<LinkSpinner /></Link>
                </div>
              </li>
            ))}
          </ul>
        ) : <NoResults hint="Try another category or community." clearHref="/businesses" />}
        <Pager path="/businesses" params={filters} meta={meta} />
      </Section>
    </>
  );
}
