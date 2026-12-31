"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { ListFilters } from "@/components/ui/list-filters";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { TableSkeleton } from "@/components/ui/skeleton";
import {
  useJobFilterOptions,
  useMatchingJobs,
  useMyJobApplications,
  useOpenJobs,
} from "@/hooks/queries/use-jobs";
import { useProfile } from "@/hooks/queries/use-profile";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { jobDeadline, jobPay, jobTypes } from "@/lib/format";
import type { Job, JobFilter, JobType } from "@/interfaces/job.interface";
import { JobPanel } from "./job-panel";
import { PageButtons } from "./page-buttons";
import { Nothing, PageHead, Tag } from "./parts";

const everything: JobFilter = {
  q: "",
  category: "",
  location: "",
  type: "",
  page: 1,
  limit: 10,
};
/** Only for the numbers on the tabs. */
const countOnly = { page: 1, limit: 1 };

export function JobList({ base }: { base: string }) {
  const {
    filter: { tab, ...filter },
    change,
    reset,
    version,
  } = useUrlFilter<JobFilter & { tab: "" | "all" }>(
    { tab: "", ...everything },
    { tab: oneOf(["all"]), type: oneOf(Object.keys(jobTypes)) },
    ["tab"],
  );
  const showAll = tab === "all";
  const { page, limit } = filter;
  const matches = useMatchingJobs({ page, limit }, !showAll);
  const open = useOpenJobs(filter, showAll);
  const matchCount = useMatchingJobs(countOnly).data?.meta.total;
  const openCount = useOpenJobs({ ...everything, ...countOnly }).data?.meta
    .total;
  const options = useJobFilterOptions().data;
  const applications = useMyJobApplications();
  const profile = useProfile();
  const [selected, setSelected] = useState<Job | null>(null);

  const jobs = showAll ? open : matches;
  const applied = (job: Job) =>
    applications.data?.some(
      (a) => a.job.id === job.id && a.status !== "WITHDRAWN",
    );
  const known = ({ skills }: Job) =>
    skills.filter((s) => profile.data?.skills.includes(s)).length;

  return (
    <>
      <PageHead
        title="Jobs"
        intro="Open jobs, starting with those that ask for your skills."
      />
      <FilterTabs
        value={tab}
        onChange={(tab) => change({ tab })}
        tabs={[
          { value: "", label: "Fit my skills", count: matchCount },
          { value: "all", label: "All jobs", count: openCount },
        ]}
      />
      {showAll && (
        <ListFilters
          key={version}
          search={{
            label: "Job, employer or skill",
            value: filter.q,
            onSearch: (q) => change({ q }),
          }}
          selects={[
            {
              label: "All kinds of work",
              value: filter.category,
              options:
                options?.categories.map(({ name }) => [name, name]) ?? [],
              onChange: (category) => change({ category }),
            },
            {
              label: "All places",
              value: filter.location,
              options: options?.locations.map((l) => [l, l]) ?? [],
              onChange: (location) => change({ location }),
            },
            {
              label: "All types",
              value: filter.type,
              options: Object.entries(jobTypes),
              onChange: (type) => change({ type: type as JobType | "" }),
            },
          ]}
          onReset={reset}
        />
      )}
      <QueryState
        queries={[jobs, applications, profile]}
        skeleton={<TableSkeleton rows={5} />}
      >
        {() =>
          jobs.data!.items.length ? (
            <RecordTable
              columns={["Job", "Employer", "Place", "Pay", "Skills", "Closes"]}
              rows={jobs.data!.items.map((job) => ({
                id: job.id,
                cells: [
                  job.title,
                  job.employer.name,
                  job.location,
                  jobPay(job),
                  job.skills.length
                    ? `You have ${known(job)} of ${job.skills.length}`
                    : "",
                  applied(job) ? (
                    <Tag key="closes" tone="good">
                      Applied
                    </Tag>
                  ) : (
                    jobDeadline(job)
                  ),
                ],
                actions: (
                  <Button
                    type="button"
                    variant="outline"
                    aria-label={`View ${job.title}`}
                    onClick={() => setSelected(job)}
                  >
                    View
                  </Button>
                ),
              }))}
              footer={
                <PageButtons
                  meta={jobs.data!.meta}
                  onPage={(page) => change({ page })}
                />
              }
            />
          ) : page > 1 ? (
            <div className="grid justify-items-start gap-3">
              <Nothing>There is nothing on page {page}.</Nothing>
              <Button
                type="button"
                variant="outline"
                onClick={() => change({ page: 1 })}
              >
                Go to page 1
              </Button>
            </div>
          ) : showAll ? (
            <Nothing>No open jobs match these filters.</Nothing>
          ) : (
            <div className="grid justify-items-start gap-3">
              <Nothing>
                {profile.data!.skills.length
                  ? "No other open jobs ask for your skills right now."
                  : "Add your skills and we will show the jobs that ask for them."}
              </Nothing>
              <Button
                type="button"
                variant="outline"
                onClick={() => change({ tab: "all" })}
              >
                See all jobs
              </Button>
            </div>
          )
        }
      </QueryState>
      <JobPanel job={selected} base={base} onClose={() => setSelected(null)} />
    </>
  );
}
