"use client";
import { Briefcase } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { textLink } from "@/components/site/section";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { DashboardSkeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useEnquiries, useNewMessages } from "@/hooks/queries/use-enquiries";
import {
  useMatchingJobs,
  useMyJobApplications,
} from "@/hooks/queries/use-jobs";
import { useProfile } from "@/hooks/queries/use-profile";
import { useSavedItems } from "@/hooks/queries/use-saved-items";
import {
  useMyScholarships,
  useOpenScholarships,
} from "@/hooks/queries/use-scholarships";
import { useMyTraining, useOpenTraining } from "@/hooks/queries/use-training";
import {
  countOf,
  formatDate,
  formatNaira,
  formatRecent,
  greeting,
  jobPay,
  joined,
  placeOf,
} from "@/lib/format";
import type { EnquiryFilter } from "@/interfaces/enquiry.interface";
import type { Job } from "@/interfaces/job.interface";
import { isShortlisted } from "./job-applications";
import { JobPanel } from "./job-panel";
import { Box, IconBox, Initials, Item, PageHead, Tag } from "./parts";
import { PersonNotice } from "./verification-notice";
import { isListed, ShareButton, WorkCard } from "./work-card";
import { WorkCards } from "./work-cards";

const base = "/dashboard/artisan";
const latestMessages: EnquiryFilter = { status: "", page: 1, limit: 3 };
const bestJobs = { page: 1, limit: 3 };
/** "today" or "10 Dec", for the middle of a sentence. */
const recently = (iso: string) =>
  formatRecent(iso).replace(/^(Today|Yesterday)/, (day) => day.toLowerCase());

export function ArtisanDashboard() {
  const { data: user } = useCurrentUser();
  const profile = useProfile();
  const enquiries = useEnquiries(latestMessages);
  const newMessages = useNewMessages();
  const applications = useMyJobApplications();
  const matches = useMatchingJobs(bestJobs);
  const saved = useSavedItems();
  const [job, setJob] = useState<Job | null>(null);

  return (
    <>
      <QueryState
        queries={[
          profile,
          enquiries,
          newMessages,
          applications,
          matches,
          saved,
        ]}
        skeleton={<DashboardSkeleton />}
      >
        {() => {
          const me = profile.data!;
          const unread = newMessages.data!.meta.total;
          const shortlisted = applications.data!.filter(isShortlisted);
          const savedJobs = saved.data!.flatMap((s) => (s.job ? [s.job] : []));
          const nextToClose = savedJobs
            .flatMap(({ status, closesAt }) =>
              status === "OPEN" && closesAt && new Date(closesAt) > new Date()
                ? [closesAt]
                : [],
            )
            .sort()[0];
          const todo = unread + shortlisted.length;
          return (
            <>
              <PageHead
                title={`${greeting()}, ${user?.fullName.split(" ")[0]}`}
                intro={
                  me.work ? (
                    <>
                      {joined(", ", me.work.occupation, placeOf(me))}
                      <VerifiedBadge status={me.verification} />{" "}
                      {todo
                        ? `${countOf(todo, "thing needs", "things need")} action.`
                        : "Nothing is waiting for you."}
                    </>
                  ) : (
                    "Fill in your work card so customers can find you."
                  )
                }
              >
                <ButtonLink href={`${base}/jobs`} variant="outline">
                  Find jobs
                </ButtonLink>
              </PageHead>

              <PersonNotice profile={me} editHref={`${base}/card`} />

              <WorkCards
                cards={[
                  {
                    label: "New messages",
                    count: unread,
                    text: unread
                      ? `From customers, newest ${recently(newMessages.data!.items[0].createdAt)}`
                      : "You have read them all",
                    href: `${base}/messages`,
                  },
                  {
                    label: "Shortlisted",
                    count: shortlisted.length,
                    text: shortlisted.length
                      ? `${shortlisted[0].job.employer.name} may call you`
                      : "No employer has picked you yet",
                    href: `${base}/applications?tab=shortlisted`,
                  },
                  {
                    label: "Jobs that fit you",
                    count: matches.data!.meta.total,
                    text: me.skills.length
                      ? "They ask for your skills"
                      : "Add your skills to see them",
                    href: `${base}/jobs`,
                  },
                  {
                    label: "Saved jobs",
                    count: savedJobs.length,
                    text: nextToClose
                      ? `Next one closes ${formatDate(nextToClose)}`
                      : "Keep jobs here for later",
                    href: `${base}/saved`,
                  },
                ]}
              />

              <div className="grid items-start gap-4.5 xl:grid-cols-[minmax(0,1fr)_330px]">
                <div className="grid gap-4.5">
                  <Box
                    title="Messages from customers"
                    href={`${base}/messages`}
                    link="All messages"
                  >
                    {enquiries.data!.items.length ? (
                      <ul className="-mb-4 divide-y divide-line border-t border-line">
                        {enquiries.data!.items.map((e) => (
                          <Item
                            key={e.id}
                            icon={<Initials name={e.name} />}
                            title={e.name}
                            text={e.message}
                            aside={
                              <span className="flex items-center gap-3 max-sm:mt-1.5">
                                {e.status === "NEW" && (
                                  <Tag tone="now">New</Tag>
                                )}
                                {formatRecent(e.createdAt)}
                              </span>
                            }
                          />
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted">
                        Messages from customers appear here.{" "}
                        {isListed(me)
                          ? "Share your work card so people can write to you."
                          : "Show your work card in the public directory so people can find you."}
                      </p>
                    )}
                  </Box>
                  <Box
                    title="Jobs that fit your skills"
                    href={`${base}/jobs`}
                    link="All jobs"
                  >
                    {matches.data!.items.length ? (
                      <ul className="-mb-4 divide-y divide-line border-t border-line">
                        {matches.data!.items.map((j) => (
                          <JobLine
                            key={j.id}
                            job={j}
                            onView={() => setJob(j)}
                          />
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted">
                        {me.skills.length
                          ? "No other open jobs ask for your skills right now."
                          : "Add skills to your work card and we will show the jobs that ask for them."}
                      </p>
                    )}
                  </Box>
                </div>
                <div className="grid gap-4.5">
                  <WorkCard profile={me}>
                    {isListed(me) && <ShareButton profile={me} />}
                    <Link
                      href={`${base}/card`}
                      className={`${textLink} text-[15px] text-white`}
                    >
                      Edit card
                    </Link>
                  </WorkCard>
                  <Learn />
                </div>
              </div>
            </>
          );
        }}
      </QueryState>
      {/* Outside the content, so it can close by itself after an application is sent. */}
      <JobPanel job={job} base={base} onClose={() => setJob(null)} />
    </>
  );
}

function JobLine({ job, onView }: { job: Job; onView: () => void }) {
  return (
    <li className="flex items-center gap-3.5 py-4">
      <IconBox icon={Briefcase} />
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold">{job.title}</h3>
        <p className="text-sm text-muted">
          {joined(", ", job.employer.name, job.location)}
        </p>
        <p className="text-sm text-muted">
          <span className="font-medium text-ink">{jobPay(job)}</span>
          {job.closesAt && `, closes ${formatDate(job.closesAt)}`}
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        aria-label={`View ${job.title}`}
        onClick={onView}
      >
        View
      </Button>
    </li>
  );
}

/** Courses and scholarships this person has not applied for. */
function Learn() {
  const courses = useOpenTraining();
  const myCourses = useMyTraining();
  const scholarships = useOpenScholarships();
  const myScholarships = useMyScholarships();
  return (
    <Box title="Learn and earn more">
      <QueryState queries={[courses, myCourses, scholarships, myScholarships]}>
        {() => {
          const course = courses.data!.find(
            (c) =>
              !myCourses.data!.some(
                (a) => a.training.id === c.id && a.status !== "WITHDRAWN",
              ),
          );
          const scholarship = scholarships.data!.find(
            (s) =>
              !myScholarships.data!.some(
                (a) => a.scholarship.id === s.id && a.status !== "WITHDRAWN",
              ),
          );
          if (!course && !scholarship)
            return <p className="text-muted">Nothing new is open right now.</p>;
          return (
            <ul className="-mb-4 divide-y divide-line border-t border-line">
              {course && (
                <Item
                  title={course.title}
                  text={joined(
                    ", ",
                    course.provider,
                    course.startsAt && `starts ${formatDate(course.startsAt)}`,
                  )}
                  href={`${base}/training`}
                />
              )}
              {scholarship && (
                <Item
                  title={scholarship.name}
                  text={joined(
                    ", ",
                    scholarship.amount !== null &&
                      formatNaira(scholarship.amount),
                    scholarship.closesAt &&
                      `closes ${formatDate(scholarship.closesAt)}`,
                  )}
                  href={`${base}/scholarships`}
                />
              )}
            </ul>
          );
        }}
      </QueryState>
    </Box>
  );
}
