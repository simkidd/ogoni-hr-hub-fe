"use client";
import { useState } from "react";
import { PageButtons } from "@/components/dashboard/page-buttons";
import { Nothing, PageHead } from "@/components/dashboard/parts";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { ListFilters } from "@/components/ui/list-filters";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { TableSkeleton } from "@/components/ui/skeleton";
import { useApplicants, useMyJobs } from "@/hooks/queries/use-hiring";
import { isUuid, oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { formatRecent, formatWait, placeOf, years } from "@/lib/format";
import { applicantStatuses, totalOf } from "@/lib/hiring";
import type {
  Applicant,
  ApplicantFilter,
  ApplicantStatus,
} from "@/interfaces/job.interface";
import { ApplicantPanel } from "./applicant-panel";

const statuses = Object.keys(applicantStatuses) as ApplicantStatus[];

export function Applicants() {
  const { filter, change, reset, version } = useUrlFilter<ApplicantFilter>(
    { q: "", jobId: "", status: "SUBMITTED", page: 1, limit: 10 },
    { jobId: isUuid, status: oneOf(statuses) },
    ["status"],
  );
  const jobs = useMyJobs();
  const applicants = useApplicants(filter);
  const [selected, setSelected] = useState<Applicant | null>(null);
  const counted = jobs.data?.filter(
    (j) => !filter.jobId || j.id === filter.jobId,
  );
  const waiting = filter.status === "SUBMITTED";

  return (
    <>
      <PageHead
        title="Applicants"
        intro="People who applied for your jobs, longest waiting first."
      />
      <FilterTabs
        value={filter.status}
        onChange={(status) => change({ status })}
        tabs={statuses.map((value) => ({
          value,
          label: applicantStatuses[value][0],
          count: counted && totalOf(counted, value),
        }))}
      />
      <ListFilters
        key={version}
        search={{
          label: "Name or skill",
          value: filter.q,
          onSearch: (q) => change({ q }),
        }}
        selects={[
          {
            label: "All jobs",
            value: filter.jobId,
            options:
              jobs.data
                ?.filter((j) => j.status !== "DRAFT")
                .map((j) => [j.id, j.title]) ?? [],
            onChange: (jobId) => change({ jobId }),
          },
        ]}
        onReset={reset}
      />
      <QueryState
        queries={[applicants, jobs]}
        skeleton={<TableSkeleton rows={5} />}
      >
        {() =>
          applicants.data!.items.length ? (
            <RecordTable
              columns={[
                "Name",
                "Job",
                "Occupation",
                "Experience",
                "Place",
                waiting ? "Waiting" : "Applied",
              ]}
              rows={applicants.data!.items.map((a) => ({
                id: a.id,
                cells: [
                  <>
                    {a.person.fullName}
                    <VerifiedBadge status={a.person.verification} />
                  </>,
                  a.job.title,
                  a.person.occupation,
                  a.person.yearsExperience != null &&
                    years(a.person.yearsExperience),
                  placeOf(a.person),
                  waiting
                    ? formatWait(a.submittedAt)
                    : formatRecent(a.submittedAt),
                ],
                actions: (
                  <Button
                    type="button"
                    variant="outline"
                    aria-label={`${waiting ? "Review" : "View"} ${a.person.fullName}`}
                    onClick={() => setSelected(a)}
                  >
                    {waiting ? "Review" : "View"}
                  </Button>
                ),
              }))}
              footer={
                <PageButtons
                  meta={applicants.data!.meta}
                  onPage={(page) => change({ page })}
                />
              }
            />
          ) : filter.page > 1 ? (
            <div className="grid justify-items-start gap-3">
              <Nothing>There is nothing on page {filter.page}.</Nothing>
              <Button
                type="button"
                variant="outline"
                onClick={() => change({ page: 1 })}
              >
                Go to page 1
              </Button>
            </div>
          ) : (
            <Nothing>
              {reset
                ? "No applicants match these filters."
                : waiting
                  ? "Nobody is waiting for an answer."
                  : "No applicants here yet."}
            </Nothing>
          )
        }
      </QueryState>
      <ApplicantPanel applicant={selected} onClose={() => setSelected(null)} />
    </>
  );
}
