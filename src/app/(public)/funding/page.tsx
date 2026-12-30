import type { Metadata } from "next";
import { FilterBar } from "@/components/site/filter-bar";
import { Pager } from "@/components/site/pager";
import { NoResults, RecordList, RecordRow } from "@/components/site/record-list";
import { PageBanner, Section } from "@/components/site/section";
import { formatNaira, fundingDeadline, fundingStatuses, fundingTypes } from "@/lib/format";
import { publicApi } from "@/lib/public-api";
import { asOptions, readPage, readParam, type SearchParams } from "@/lib/search-params";
import type { FundingProgramme } from "@/interfaces/funding.interface";

export const metadata: Metadata = { title: "Grants and Funding" };

const amounts = ["300000", "500000", "1000000"];

export default async function FundingPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const { sponsors } = await publicApi.get<{ sponsors: string[] }>("/funding/programmes/filters");
  const type = readParam(params, "type", Object.keys(fundingTypes));
  const sponsor = readParam(params, "sponsor", sponsors);
  const amount = readParam(params, "amount", amounts);
  const status = readParam(params, "status", Object.keys(fundingStatuses));

  const filters = { type, sponsor, amount, status };
  const { items: results, meta } = await publicApi.page<FundingProgramme>("/funding/programmes", { ...filters, page: readPage(params) });

  return (
    <>
      <PageBanner title="Grants and Funding" intro="Grants, loans and business support, with eligibility shown up front." />
      <Section tone="white">
        <FilterBar
          filters={[
            { name: "type", label: "Funding category", value: type, options: Object.entries(fundingTypes).map(([value, label]) => ({ value, label })) },
            { name: "sponsor", label: "Sponsor", value: sponsor, options: asOptions(sponsors) },
            { name: "amount", label: "Funding amount", value: amount, options: amounts.map((v) => ({ value: v, label: `${formatNaira(Number(v))} or more` })) },
            { name: "status", label: "Status", value: status, options: Object.entries(fundingStatuses).map(([value, label]) => ({ value, label })) },
          ]}
        />
        <p role="status" className="mb-6 text-sm text-muted">{meta.total} {meta.total === 1 ? "programme" : "programmes"}</p>
        {results.length
          ? <RecordList>{results.map((p) => <RecordRow key={p.id} title={p.name} subtitle={`${p.sponsor}. ${p.eligibility}`} detail={`Up to ${formatNaira(p.maxAmount)}, ${fundingDeadline(p)}`} href={`/funding/${p.id}`} linkLabel="View opportunity" />)}</RecordList>
          : <NoResults hint="Try a smaller amount or another sponsor." clearHref="/funding" />}
        <Pager path="/funding" params={filters} meta={meta} />
      </Section>
    </>
  );
}
