import Link from "next/link";
import { connection } from "next/server";
import { CentreRows } from "@/components/site/centre-rows";
import { Photo } from "@/components/site/photo";
import { RecordList, RecordRow } from "@/components/site/record-list";
import {
  container,
  heading,
  Section,
  SectionHeading,
} from "@/components/site/section";
import { TalentCard } from "@/components/site/talent-card";
import { ButtonLink } from "@/components/ui/button";
import {
  formatNumber,
  jobDeadline,
  jobTypes,
  joined,
  placeOf,
} from "@/lib/format";
import { optional, publicApi } from "@/lib/public-api";
import type { Business } from "@/interfaces/business.interface";
import type { Centre } from "@/interfaces/location.interface";
import type { Job } from "@/interfaces/job.interface";
import type { PublicTotals } from "@/interfaces/report.interface";
import type { Talent } from "@/interfaces/talent.interface";

// The rounded corner sits away from the text in each tile.
const communities = [
  {
    lga: "Khana",
    town: "Bori",
    style: "bg-forest text-white rounded-tr-[110px]",
  },
  { lga: "Gokana", town: "Kpor", style: "bg-gold text-ink rounded-br-[110px]" },
  {
    lga: "Tai",
    town: "Saakpenwa",
    style: "bg-mist text-ink rounded-tr-[110px]",
  },
  {
    lga: "Eleme",
    town: "Ogale",
    style: "bg-ink text-white rounded-br-[110px]",
  },
];

const funding = [
  ["Startup funding", "Seed support for new ventures"],
  ["Business grants", "Capital to expand a working business"],
  ["Agricultural financing", "Inputs, equipment and processing"],
  ["Youth empowerment", "Skills and starter support"],
  ["Women entrepreneurship", "Finance and peer networks"],
  ["Business development", "Planning, records and market access"],
];

export default async function HomePage() {
  await connection();
  // The page still opens when the API is down. Parts that could not load are left out.
  const [totals, talent, businesses, jobs, centres] = await Promise.all([
    optional(publicApi.get<PublicTotals>("/reports/public")),
    optional(publicApi.page<Talent>("/talent", { limit: 4 })),
    optional(publicApi.page<Business>("/businesses", { limit: 3 })),
    optional(publicApi.page<Job>("/jobs", { limit: 3 })),
    optional(publicApi.get<Centre[]>("/centres")),
  ]);
  const featured = businesses?.items ?? [];
  const stats: [number, string][] = totals
    ? [
        [totals.people, "People registered"],
        [totals.verified, "Verified profiles"],
        [totals.businesses, "Businesses"],
        [totals.openJobs, "Employment opportunities"],
      ]
    : [];
  return (
    <>
      <section className="on-dark grid bg-forest text-white lg:grid-cols-[1.22fr_1fr]">
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:min-h-[556px] lg:py-20 lg:pr-10 lg:pl-[max(4rem,calc((100vw-1280px)/2+4rem))]">
          <h1 className="font-display text-[42px] leading-[1.05] font-bold tracking-[-0.03em] sm:text-6xl xl:text-[68px]">
            Connecting Ogoni Talent to Opportunities.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Discover skilled people, access employment, grow businesses and
            unlock opportunities across Ogoniland and beyond.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/register">Register Now</ButtonLink>
            <ButtonLink href="/talent" variant="onDark">
              Find Talent
            </ButtonLink>
          </div>
        </div>
        <div className="grid min-h-[320px] grid-cols-[1.5fr_1fr] grid-rows-2 gap-2 text-ink sm:min-h-[420px]">
          <Photo
            label="Photo: sponsor"
            className="row-span-2"
            src="/photos/img_2194.jpg"
            sizes="(min-width: 1024px) 30vw, 60vw"
            preload
          />
          <Photo
            label="Photo: young graduate"
            imgClassName="object-top!"
            src="/photos/1004265569.jpg"
            sizes="(min-width: 1024px) 18vw, 40vw"
          />
          <Photo
            label="Photo: market entrepreneur"
            src="/photos/1004263161.jpg"
            sizes="(min-width: 1024px) 18vw, 40vw"
            imgClassName="object-top!"
          />
        </div>
      </section>
      <div className="stripes h-3.5" />

      {stats.length > 0 && (
        <div className="bg-white py-10">
          <div className={container}>
            <dl className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
              {stats.map(([value, label]) => (
                <div
                  key={label}
                  className="flex flex-col-reverse justify-end border-l border-rule pl-5"
                >
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-display text-4xl font-light tracking-[-0.02em] text-forest sm:text-[44px]">
                    {formatNumber(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}

      <Section>
        <SectionHeading title="Explore Ogoni communities" />
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {communities.map((c) => (
            <li key={c.lga}>
              <Link
                href={`/talent?lga=${c.lga}`}
                className={`group flex min-h-[220px] flex-col justify-between p-6 lg:min-h-[348px] ${c.style}`}
              >
                <span className="font-display text-4xl font-semibold tracking-[-0.02em]">
                  {c.lga}
                </span>
                <span className="max-w-[190px] group-hover:underline">
                  Explore {c.town} and surrounding communities
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {talent && talent.items.length > 0 && (
        <Section tone="white">
          <SectionHeading
            title="Discover Ogoni talent"
            href="/talent"
            linkLabel="Explore the talent directory"
          />
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {talent.items.map((p) => (
              <TalentCard key={p.id} person={p} />
            ))}
          </ul>
        </Section>
      )}

      {featured.length > 0 && (
        <Section>
          <SectionHeading
            title="Businesses built in Ogoniland"
            href="/businesses"
            linkLabel="Browse the business directory"
          />
          <div className="grid gap-10 lg:grid-cols-2">
            <Photo
              label={`Business photo: ${featured[0].name}`}
              src="/photos/featured-business.jpg"
              className="min-h-[260px] sm:min-h-[400px]"
            />
            <RecordList>
              {featured.map((b) => (
                <RecordRow
                  key={b.id}
                  title={b.name}
                  subtitle={joined(" · ", b.category, placeOf(b))}
                  detail={b.description ?? undefined}
                  href={`/businesses/${b.id}`}
                  linkLabel="View"
                />
              ))}
            </RecordList>
          </div>
        </Section>
      )}

      {jobs && jobs.items.length > 0 && (
        <Section tone="white">
          <SectionHeading
            title="Jobs and contracts"
            href="/jobs"
            linkLabel="See all opportunities"
          />
          <RecordList>
            {jobs.items.map((j) => (
              <RecordRow
                key={j.id}
                title={j.title}
                subtitle={`${j.employer.name} · ${j.location}`}
                detail={`${jobTypes[j.type]} · ${j.closesAt ? `Apply by ${jobDeadline(j)}` : jobDeadline(j)}`}
                href={`/jobs/${j.id}`}
                linkLabel="View details"
              />
            ))}
          </RecordList>
        </Section>
      )}

      <Section tone="forest">
        <h2 className={heading}>Funding that moves an idea forward</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {funding.map(([title, text]) => (
            <li key={title} className="border-t-2 border-gold pt-4">
              <h3 className="font-display text-xl font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-white/85">{text}</p>
            </li>
          ))}
        </ul>
        <ButtonLink href="/funding" className="mt-9">
          Explore grants and funding
        </ButtonLink>
      </Section>

      <Section className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className={`${heading} mb-4`}>Support for entrepreneurs</h2>
          <RecordList>
            <RecordRow
              title="Business visibility"
              subtitle="Be found by customers and partners."
              href="/businesses"
              linkLabel="Learn more"
            />
            <RecordRow
              title="Funding opportunities"
              subtitle="Match your stage to open programmes."
              href="/funding"
              linkLabel="Learn more"
            />
            <RecordRow
              title="Training and mentorship"
              subtitle="Learn from experienced practitioners. Coming later."
            />
            <RecordRow
              title="Investment connections"
              subtitle="Introduce your business to investors. Coming later."
            />
          </RecordList>
        </div>
        <Photo
          label="Photo: entrepreneur in her workshop"
          src="/photos/entrepreneur-workshop.jpg"
          className="min-h-[300px] lg:min-h-[520px]"
        />
      </Section>

      <section className="grid bg-ink text-white lg:grid-cols-[1fr_1.27fr]">
        <Photo
          label="Photo: diaspora professional mentoring"
          src="/photos/diaspora-mentoring.jpg"
          className="min-h-[260px] text-ink lg:min-h-[420px]"
        />
        <div className="on-dark flex flex-col items-start justify-center px-5 py-14 sm:px-8 lg:px-[76px]">
          <h2 className={heading}>Far from home, still part of its future</h2>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">
            Ogoni professionals abroad and across Nigeria can mentor, invest,
            open professional doors and support community development.
          </p>
          <ButtonLink href="/register" className="mt-6">
            Connect as diaspora
          </ButtonLink>
        </div>
      </section>

      <Section tone="sage" className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className={heading}>No internet? Register in your community.</h2>
          <p className="mt-4 max-w-lg leading-relaxed text-muted">
            Visit a community registration centre, where an officer helps you
            create your profile. Bring your phone number and details of your
            skills or business.
          </p>
          <ButtonLink href="/centres" variant="forest" className="mt-6">
            Find a registration centre
          </ButtonLink>
        </div>
        {centres && <CentreRows list={centres} />}
      </Section>

      <Section tone="white">
        <SectionHeading title="Stories of what’s possible" />
        <div className="grid gap-12 lg:grid-cols-2">
          <Story
            quote="My profile helped a contractor find me. That first job led to two more."
            by="An electrician in Khana"
          />
          <Story
            quote="Mentorship helped me price my work and keep proper records."
            by="A designer in Gokana"
          />
        </div>
      </Section>

      <Section>
        <h2 className="mb-6 text-muted">Partners and sponsors</h2>
        <ul className="grid grid-cols-2 gap-3 text-center text-sm lg:grid-cols-4">
          {[
            "Government partner",
            "Development partner",
            "Private sector partner",
            "Funding sponsor",
          ].map((p) => (
            <li
              key={p}
              className="grid min-h-[72px] place-items-center border border-rule px-3"
            >
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <div className="stripes h-3.5" />
      <Section tone="forest">
        <h2 className="font-display text-4xl leading-[1.15] font-bold tracking-[-0.03em] sm:text-[52px]">
          Your Skills. Your Business.
          <br />
          Your Opportunity. Your Future.
        </h2>
        <p className="mt-5 text-lg text-white/85">
          Put your talent where employers, customers and supporters can find it.
        </p>
        <ButtonLink href="/register" className="mt-7">
          Join OGONI HR HUB
        </ButtonLink>
      </Section>
    </>
  );
}

function Story({ quote, by }: { quote: string; by: string }) {
  return (
    <figure className="border-t-2 border-rule pt-6">
      <blockquote className="font-display text-[28px] leading-snug tracking-[-0.02em]">
        “{quote}”
      </blockquote>
      <figcaption className="mt-4 text-sm">
        {by} · Illustrative story
      </figcaption>
    </figure>
  );
}
