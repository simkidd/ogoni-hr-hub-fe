import type { Metadata } from "next";
import { CentreRows } from "@/components/site/centre-rows";
import { FactList } from "@/components/site/record-list";
import { detailGrid, PageBanner, Section, TextBlock } from "@/components/site/section";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Talk to us" intro="Reach the team, or visit a registration centre near you." />
      <Section className={detailGrid}>
        <div className="grid gap-6">
          <TextBlock title="Registration centres">Officers can help you register and update your details.</TextBlock>
          <CentreRows showHours />
        </div>
        <FactList facts={[["Office", "To be confirmed"], ["Phone", "To be confirmed"], ["Email", "To be confirmed"]]} />
      </Section>
    </>
  );
}
