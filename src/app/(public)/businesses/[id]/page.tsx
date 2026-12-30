import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { Photo } from "@/components/site/photo";
import { FactList } from "@/components/site/record-list";
import { detailGrid, Section, TextBlock } from "@/components/site/section";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { placeOf, years } from "@/lib/format";
import { publicApi } from "@/lib/public-api";
import type { Business } from "@/interfaces/business.interface";

type Props = { params: Promise<{ id: string }> };
const find = async (params: Props["params"]) => publicApi.find<Business>("/businesses", (await params).id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params))?.name };
}

export default async function BusinessPage({ params }: Props) {
  const business = await find(params);
  if (!business) notFound();
  return (
    <>
      <Photo label={`Cover photo: ${business.name}`} className="h-[200px] sm:h-[340px]" />
      <Section className={detailGrid}>
        <div className="grid gap-9">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em]">{business.name}<VerifiedBadge status={business.verification} className="size-8 align-[-4px]" /></h1>
            <p className="mt-2 text-[17px] leading-relaxed text-muted">{business.description}</p>
          </div>
          {business.products.length > 0 && <TextBlock title="Products and services">{business.products.join(", ")}.</TextBlock>}
          <div className="grid gap-3 sm:grid-cols-2">
            <Photo label="Product photo" className="aspect-[4/3]" />
            <Photo label="Team photo" className="aspect-[4/3]" />
          </div>
        </div>
        <aside className="grid gap-6">
          <FactList facts={[["Operating", business.yearsOperating === null ? "Not given" : years(business.yearsOperating)], ["Team", business.employeeCount === null ? "Not given" : `${business.employeeCount} people`], ["Location", placeOf(business)]]} />
          <EnquiryForm target={{ businessId: business.id }} />
        </aside>
      </Section>
    </>
  );
}
