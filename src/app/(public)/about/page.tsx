import type { Metadata } from "next";
import { Photo } from "@/components/site/photo";
import { RecordList, RecordRow } from "@/components/site/record-list";
import {
  detailGrid,
  heading,
  PageBanner,
  Section,
  TextBlock,
} from "@/components/site/section";

export const metadata: Metadata = { title: "About Us" };

// Without a `photo`, a labelled block shows in its place.
const sponsors: {
  name: string;
  title?: string;
  photo?: string;
  quality?: 60 | 75 | 90;
}[] = [
  {
    name: "Chief Lesi Maol",
    // title: "[Title or organisation]",
    photo: "/photos/img_2194.jpg",
  },
  {
    name: "Mr Elvis Ikoma",
    // title: "[Title or organisation]",
    photo: "/photos/1004265569.jpg",
    quality: 60, // a detailed photo, so its file is large
  },
];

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
            sizes="(min-width: 1280px) 643px, (min-width: 1024px) 52vw, 100vw"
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
      <Section
        tone="white"
        className="grid items-start gap-10 lg:grid-cols-[1fr_1.37fr] lg:gap-16"
      >
        <div>
          <h2 className={heading}>Our sponsors</h2>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed">
            We thank our sponsors for supporting OGONI HR HUB and the people of
            Khana, Gokana, Tai and Eleme.
          </p>
        </div>
        <ul className="grid gap-8 sm:grid-cols-2">
          {sponsors.map(({ name, title, photo, quality }) => (
            <li key={name}>
              <Photo
                label={`Photo: ${name}`}
                className="aspect-[4/5]"
                imgClassName="object-top"
                src={photo}
                quality={quality}
                sizes="(min-width: 1280px) 298px, (min-width: 1024px) 24vw, (min-width: 640px) 45vw, 70vw"
              />
              <h3 className="mt-4 font-display text-2xl font-semibold text-forest">
                {name}
              </h3>
              <p className="text-muted">{title}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
