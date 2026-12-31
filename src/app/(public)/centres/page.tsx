import type { Metadata } from "next";
import { CentreRows } from "@/components/site/centre-rows";
import { FilterBar } from "@/components/site/filter-bar";
import { Photo } from "@/components/site/photo";
import { NoResults } from "@/components/site/record-list";
import {
  detailGrid,
  PageBanner,
  Section,
  TextBlock,
} from "@/components/site/section";
import { publicApi } from "@/lib/public-api";
import {
  asOptions,
  readParam,
  type SearchParams,
} from "@/lib/search-params";
import type { Centre } from "@/interfaces/location.interface";

const unique = (values: (string | null)[]) =>
  [...new Set(values.filter((v) => v !== null))].sort();

export const metadata: Metadata = { title: "Registration Centres" };

export default async function CentresPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const centres = await publicApi.get<Centre[]>("/centres");
  const lgas = unique(centres.map((c) => c.lga));
  const lga = readParam(params, "lga", lgas);
  const communities = unique(
    centres.filter((c) => !lga || c.lga === lga).map((c) => c.community),
  );
  const community = readParam(params, "community", communities);
  const results = centres.filter(
    (c) => (!lga || c.lga === lga) && (!community || c.community === community),
  );

  return (
    <>
      <PageBanner
        title="Register with help, in person"
        intro="Community officers assist people without convenient internet access."
      />
      <Section>
        <FilterBar
          filters={[
            {
              name: "lga",
              label: "All LGAs",
              value: lga,
              options: asOptions(lgas),
            },
            {
              name: "community",
              label: "All communities",
              value: community,
              options: asOptions(communities),
            },
          ]}
        />
        <div className={detailGrid}>
          {results.length ? (
            <CentreRows list={results} showHours />
          ) : (
            <NoResults hint="Try another LGA." clearHref="/centres" />
          )}
          <div className="grid gap-5">
            <Photo
              label="Map of centre locations"
              src="/photos/centres-map.jpg"
              className="aspect-square"
            />
            <TextBlock title="Bring with you">
              Phone number, any identification, certificates and business
              details.
            </TextBlock>
          </div>
        </div>
      </Section>
    </>
  );
}
