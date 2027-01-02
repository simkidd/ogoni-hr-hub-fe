import type { Metadata } from "next";
import { CentreRows } from "@/components/site/centre-rows";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { FactList } from "@/components/site/record-list";
import {
  detailGrid,
  PageBanner,
  Section,
  TextBlock,
} from "@/components/site/section";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Talk to us"
        intro="Reach the team, or visit a registration centre near you."
      />
      <Section className={detailGrid}>
        <div className="grid gap-6">
          <TextBlock title="Send us a message">
            Ask the OGONI HR HUB team anything. To reach a business or a person,
            use the contact form on their own page.
          </TextBlock>
          <EnquiryForm />
        </div>
        <FactList
          facts={[
            ["Office", "To be confirmed"],
            ["Phone", "To be confirmed"],
            ["Email", "To be confirmed"],
          ]}
        />
      </Section>
      <Section tone="white" className="grid gap-6">
        <TextBlock title="Registration centres">
          Officers can help you register and update your details.
        </TextBlock>
        <CentreRows showHours />
      </Section>
    </>
  );
}
