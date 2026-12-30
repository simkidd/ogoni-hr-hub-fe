import type { Metadata } from "next";
import Link from "next/link";
import { FilterBar } from "@/components/site/filter-bar";
import { Pager } from "@/components/site/pager";
import { NoResults, RecordList, RecordRow } from "@/components/site/record-list";
import { detailGrid, PageBanner, Section } from "@/components/site/section";
import { ButtonLink } from "@/components/ui/button";
import { LinkSpinner } from "@/components/ui/spinner";
import { jobDeadline, jobTypes } from "@/lib/format";
import { publicApi } from "@/lib/public-api";
import { asOptions, readPage, readParam, type SearchParams } from "@/lib/search-params";
import type { Job } from "@/interfaces/job.interface";

export const metadata: Metadata = { title: "Jobs and Opportunities" };

interface JobFilters { categories: { name: string; count: number }[]; locations: string[] }
const summary = (job: Job) => `${jobTypes[job.type]}, ${job.closesAt ? `closes ${jobDeadline(job)}` : "open until filled"}`;

export default async function JobsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = readParam(params, "q");
  const type = readParam(params, "type", Object.keys(jobTypes));
  const location = readParam(params, "location");
  const { categories, locations } = await publicApi.get<JobFilters>("/jobs/filters", { q, type, location });
  const category = readParam(params, "category", categories.map((c) => c.name));
  const filters = { q, category, location, type };
  const { items, meta } = await publicApi.page<Job>("/jobs", { ...filters, page: readPage(params) });
  const filtered = Object.values(filters).some(Boolean);

  // The newest job leads the first page when nothing is filtered.
  const featured = !filtered && meta.page === 1 ? items[0] : undefined;
  const results = featured ? items.slice(1) : items;
  const everything = { name: "", count: categories.reduce((sum, c) => sum + c.count, 0) };
  const categoryLinks = [everything, ...categories].map(({ name, count }) => {
    const query = new URLSearchParams(Object.entries({ q, category: name, location, type }).filter(([, v]) => v)).toString();
    return { name, href: query ? `/jobs?${query}` : "/jobs", count };
  });

  return (
    <>
      <PageBanner title="Jobs and Opportunities" intro="Full-time work, contracts and apprenticeships in and around Ogoniland." />
      <Section>
        <FilterBar
          search={{ label: "Search by job title or skill", value: q }}
          keep={{ category }}
          filters={[
            { name: "location", label: "Location", value: location, options: asOptions(locations) },
            { name: "type", label: "Job type", value: type, options: Object.entries(jobTypes).map(([value, label]) => ({ value, label })) },
          ]}
        />
        <div className={detailGrid}>
          <div>
            {featured && (
              <div className="on-dark mb-9 bg-forest p-6 text-white sm:p-8">
                <p>Featured opportunity</p>
                <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em]">{featured.title}</h2>
                <p className="mt-3 text-white/85">{featured.employer.name}, {featured.location}. {summary(featured)}.</p>
                <ButtonLink href={`/jobs/${featured.id}`} className="mt-4">View job</ButtonLink>
              </div>
            )}
            <h2 className="mb-6 font-display text-[28px] font-semibold tracking-[-0.02em]">{filtered ? <span role="status">{meta.total} {meta.total === 1 ? "result" : "results"}</span> : "Recently published"}</h2>
            {results.length
              ? <RecordList>{results.map((j) => <RecordRow key={j.id} title={j.title} subtitle={`${j.employer.name}, ${j.location}`} detail={summary(j)} href={`/jobs/${j.id}`} linkLabel="View job" />)}</RecordList>
              : <NoResults hint="Try another location or job type." clearHref="/jobs" />}
            <Pager path="/jobs" params={filters} meta={meta} />
          </div>
          <nav aria-labelledby="categories" className="order-first lg:order-none">
            <h2 id="categories" className="mb-3 font-display text-[28px] font-semibold tracking-[-0.02em]">Browse by category</h2>
            <ul className="divide-y divide-rule border-t border-rule text-[15px]">
              {categoryLinks.map(({ name, href, count }) => (
                <li key={name}>
                  <Link href={href} scroll={false} aria-current={name === category ? "true" : undefined} className={`flex justify-between py-3 hover:text-forest hover:underline ${name === category ? "font-semibold text-forest" : ""}`}>
                    <span>{name || "All categories"}<LinkSpinner /></span><strong>{count}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>
    </>
  );
}
