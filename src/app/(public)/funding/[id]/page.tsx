import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FactList } from "@/components/site/record-list";
import { detailGrid, PageBanner, Section, TextBlock } from "@/components/site/section";
import { ButtonLink } from "@/components/ui/button";
import { documentTypes, formatDate, formatNaira, fundingStatuses, fundingTypes } from "@/lib/format";
import { publicApi } from "@/lib/public-api";
import type { FundingProgramme } from "@/interfaces/funding.interface";

type Props = { params: Promise<{ id: string }> };
const find = async (params: Props["params"]) => publicApi.find<FundingProgramme>("/funding/programmes", (await params).id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params))?.name };
}

export default async function FundingProgrammePage({ params }: Props) {
  const programme = await find(params);
  if (!programme) notFound();
  return (
    <>
      <PageBanner title={programme.name} intro={programme.sponsor} />
      <Section className={detailGrid}>
        <div className="grid gap-9">
          <TextBlock title="What it supports">{programme.supports}</TextBlock>
          <TextBlock title="Who can apply">{programme.eligibility}</TextBlock>
          <TextBlock title="What to prepare">
            <ul className="list-disc pl-5">{programme.requiredDocuments.map((d) => <li key={d}>{documentTypes[d]}</li>)}</ul>
          </TextBlock>
        </div>
        <aside className="grid gap-4">
          <div className="bg-forest p-7 text-white">
            <p>Funding amount</p>
            <p className="mt-1 font-display text-[32px] tracking-[-0.02em]">Up to {formatNaira(programme.maxAmount)}</p>
          </div>
          <FactList facts={[["Type", fundingTypes[programme.type]], ["Deadline", programme.closesAt ? formatDate(programme.closesAt) : "Open all year"], ["Status", fundingStatuses[programme.status]]]} />
          {programme.status === "OPEN"
            ? <div className="grid gap-3"><ButtonLink href={`/applications/new?programme=${programme.id}`} className="w-full">Start application</ButtonLink><p className="text-sm text-muted">For entrepreneurs, and artisans who want to grow their trade. You need a free account.</p></div>
            : <p className="text-sm text-muted">This programme is not taking applications right now.</p>}
        </aside>
      </Section>
    </>
  );
}
