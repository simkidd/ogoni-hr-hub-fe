import type { Metadata } from "next";
import { Photo } from "@/components/site/photo";
import { RecordList, RecordRow } from "@/components/site/record-list";
import {
  detailGrid,
  PageBanner,
  Section,
  TextBlock,
} from "@/components/site/section";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="Talent that can be found"
        intro="A workforce, enterprise and opportunity platform for the people of Khana, Gokana, Tai and Eleme."
      />
      <Section className={detailGrid}>
        <div>
          <TextBlock title="Our mission">
            Make Ogoni talent discoverable, connect people to employment,
            support businesses and promote economic development across Ogoniland
            and beyond.
          </TextBlock>
          <Photo
            label="Photo: community members at a registration day"
            className="mt-8 aspect-[16/9]"
            src="/photos/1004265327.jpg"
          />
        </div>
        <RecordList>
          <RecordRow
            title="Workers and professionals"
            subtitle="Show skills and find work."
          />
          <RecordRow
            title="Entrepreneurs"
            subtitle="Gain visibility and funding access."
          />
          <RecordRow
            title="Employers and investors"
            subtitle="Discover people and businesses."
          />
          <RecordRow title="Diaspora" subtitle="Mentor, invest and connect." />
        </RecordList>
      </Section>
    </>
  );
}
