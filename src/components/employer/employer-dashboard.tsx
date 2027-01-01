"use client";
import { useState } from "react";
import {
  Box,
  Initials,
  Nothing,
  PageHead,
  Panel,
} from "@/components/dashboard/parts";
import { CompanyNotice } from "@/components/dashboard/verification-notice";
import { WorkCards } from "@/components/dashboard/work-cards";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { DashboardSkeleton } from "@/components/ui/skeleton";
import { useCompany } from "@/hooks/queries/use-company";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useApplicants, useMyJobs } from "@/hooks/queries/use-hiring";
import { useMatchingTalent } from "@/hooks/queries/use-talent";
import { countOf, formatWait, greeting, joined, years } from "@/lib/format";
import { totalOf } from "@/lib/hiring";
import type {
  Applicant,
  ApplicantFilter,
  ApplicantStatus,
} from "@/interfaces/job.interface";
import type { Talent, TalentMatchFilter } from "@/interfaces/talent.interface";
import { ApplicantPanel } from "./applicant-panel";
import { hiringCells, hiringColumns } from "./hiring-cells";
import { JobFormModal } from "./job-form";
import { AddCompany } from "./my-company";
import { PersonPanel } from "./person-panel";

const base = "/employer";
const longestWaiting: ApplicantFilter = {
  q: "",
  jobId: "",
  status: "SUBMITTED",
  page: 1,
  limit: 4,
};
const bestPeople: TalentMatchFilter = { jobId: "", page: 1, limit: 4 };
const jobsShown = 5;

export function EmployerDashboard() {
  const { data: user } = useCurrentUser();
  const company = useCompany();
  const jobs = useMyJobs();
  const waiting = useApplicants(longestWaiting);
  const matches = useMatchingTalent(bestPeople);
  const [posting, setPosting] = useState(false);
  const [applicant, setApplicant] = useState<Applicant | null>(null);
  const [person, setPerson] = useState<Talent | null>(null);
  const hello = `${greeting()}, ${user?.fullName.split(" ")[0]}`;

  return (
    <>
      <QueryState
        queries={[company, jobs, waiting, matches]}
        skeleton={<DashboardSkeleton />}
      >
        {() => {
          const c = company.data;
          if (!c)
            return (
              <>
                <PageHead
                  title={hello}
                  intro="Post jobs and choose from people across Ogoniland."
                />
                <AddCompany />
              </>
            );
          const all = jobs.data!;
          const open = all.filter((j) => j.status === "OPEN");
          const toReview = totalOf(all, "SUBMITTED");
          const jobsWith = (status: ApplicantStatus) =>
            all.filter((j) => j.applicationsByStatus[status]).length;
          const shortlisted = totalOf(all, "SHORTLISTED");
          const interviews = totalOf(all, "INTERVIEW");
          const oldest = waiting.data!.items[0];
          const fit = matches.data!;
          return (
            <>
              <PageHead
                title={hello}
                intro={
                  <>
                    {c.name}
                    <VerifiedBadge status={c.verification} />
                    {c.verification === "VERIFIED" ? " " : ", "}
                    {joined(", ", c.industry, c.location)}.{" "}
                    {toReview
                      ? `${countOf(toReview, "person is", "people are")} waiting for an answer.`
                      : "Nobody is waiting for an answer."}
                  </>
                }
              >
                <Button type="button" onClick={() => setPosting(true)}>
                  Post a job
                </Button>
              </PageHead>

              <CompanyNotice
                status={c.verification}
                editHref={`${base}/company`}
              />

              <WorkCards
                cards={[
                  {
                    label: "To review",
                    count: toReview,
                    text: oldest
                      ? `Longest wait: ${formatWait(oldest.submittedAt).toLowerCase()}`
                      : "Nobody is waiting",
                    href: `${base}/applicants`,
                  },
                  {
                    label: "Shortlisted",
                    count: shortlisted,
                    text: shortlisted
                      ? `Across ${countOf(jobsWith("SHORTLISTED"), "job")}`
                      : "Nobody on your shortlist",
                    href: `${base}/applicants?status=SHORTLISTED`,
                  },
                  {
                    label: "Interviews",
                    count: interviews,
                    text: interviews
                      ? "Waiting for your decision"
                      : "No interviews yet",
                    href: `${base}/applicants?status=INTERVIEW`,
                  },
                  {
                    label: "People who fit",
                    count: fit.meta.total,
                    text: open.length
                      ? "They have not applied yet"
                      : "Post a job to see them",
                    href: `${base}/talent`,
                  },
                ]}
              />

              <Panel
                title="Your open jobs"
                href={all.length ? `${base}/jobs` : undefined}
                linkLabel="All jobs"
              >
                {open.length ? (
                  <RecordTable
                    columns={["Job", ...hiringColumns]}
                    rows={open.slice(0, jobsShown).map((job) => ({
                      id: job.id,
                      cells: [job.title, ...hiringCells(job)],
                      actions: (
                        <ButtonLink
                          href={`${base}/applicants?jobId=${job.id}`}
                          variant="outline"
                          aria-label={`See applicants for ${job.title}`}
                        >
                          Open
                        </ButtonLink>
                      ),
                    }))}
                  />
                ) : (
                  <Nothing>
                    You have no open jobs. Post one and people can apply today.
                  </Nothing>
                )}
              </Panel>

              <div className="grid items-start gap-4.5 xl:grid-cols-2">
                <Box
                  title="Waiting longest"
                  href={toReview ? `${base}/applicants` : undefined}
                  link={`Review all ${toReview}`}
                >
                  {waiting.data!.items.length ? (
                    <ul className="-mb-4 divide-y divide-line border-t border-line">
                      {waiting.data!.items.map((a) => (
                        <PersonLine
                          key={a.id}
                          name={a.person.fullName}
                          badge={
                            <VerifiedBadge status={a.person.verification} />
                          }
                          text={joined(
                            ", ",
                            a.job.title,
                            a.person.yearsExperience != null &&
                              years(a.person.yearsExperience),
                          )}
                          aside={formatWait(a.submittedAt)}
                          action="Review"
                          onOpen={() => setApplicant(a)}
                        />
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted">
                      New applicants show here, longest waiting first.
                    </p>
                  )}
                </Box>
                <Box
                  title="People who fit your jobs"
                  href={`${base}/talent`}
                  link="Find talent"
                >
                  {fit.items.length ? (
                    <ul className="-mb-4 divide-y divide-line border-t border-line">
                      {fit.items.map((p) => (
                        <PersonLine
                          key={p.id}
                          name={p.name}
                          badge={<VerifiedBadge status={p.verification} />}
                          text={joined(
                            ", ",
                            p.occupation,
                            p.community,
                            p.yearsExperience !== null &&
                              years(p.yearsExperience),
                          )}
                          action="View"
                          onOpen={() => setPerson(p)}
                        />
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted">
                      {open.length
                        ? "Nobody else has the skills your open jobs ask for right now."
                        : "Post a job with the skills you need, and we will show who has them."}
                    </p>
                  )}
                </Box>
              </div>
            </>
          );
        }}
      </QueryState>
      {/* Outside the content, so they can close by themselves after a change. */}
      <JobFormModal
        edit={posting ? {} : null}
        place={company.data?.location}
        onClose={() => setPosting(false)}
      />
      <ApplicantPanel
        applicant={applicant}
        onClose={() => setApplicant(null)}
      />
      <PersonPanel person={person} onClose={() => setPerson(null)} />
    </>
  );
}

function PersonLine({
  name,
  badge,
  text,
  aside,
  action,
  onOpen,
}: {
  name: string;
  badge: React.ReactNode;
  text: string;
  aside?: string;
  action: string;
  onOpen: () => void;
}) {
  return (
    <li className="flex items-center gap-3.5 py-4">
      <Initials name={name} />
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold">
          {name}
          {badge}
        </h3>
        <p className="text-sm text-muted">{text}</p>
      </div>
      {aside && (
        <span className="text-sm text-muted max-sm:hidden">{aside}</span>
      )}
      <Button
        type="button"
        variant="outline"
        aria-label={`${action} ${name}`}
        onClick={onOpen}
      >
        {action}
      </Button>
    </li>
  );
}
