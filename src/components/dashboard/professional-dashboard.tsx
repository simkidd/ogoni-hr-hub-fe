"use client";
import { useState } from "react";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { ButtonLink } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { DashboardSkeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useNewMessages } from "@/hooks/queries/use-enquiries";
import {
  useMatchingJobs,
  useMyJobApplications,
} from "@/hooks/queries/use-jobs";
import {
  useAdviceRequests,
  useMentorRequests,
} from "@/hooks/queries/use-mentorship";
import { useProfile } from "@/hooks/queries/use-profile";
import { useSavedItems } from "@/hooks/queries/use-saved-items";
import { countOf, greeting, joined, placeOf, recently } from "@/lib/format";
import type { Job, JobApplication } from "@/interfaces/job.interface";
import { ApplicationBoard } from "./application-board";
import { CvProgress } from "./cv-parts";
import { ApplicationPanel, isShortlisted } from "./job-applications";
import { JobLine } from "./job-line";
import { JobPanel } from "./job-panel";
import { Box, Initials, Item, Nothing, PageHead, Panel, Tag } from "./parts";
import { savedJobsCard } from "./saved-jobs-card";
import { PersonNotice } from "./verification-notice";
import { WorkCards } from "./work-cards";

const base = "/dashboard/professional";
const bestJobs = { page: 1, limit: 4 };

export function ProfessionalDashboard() {
  const { data: user } = useCurrentUser();
  const profile = useProfile();
  const newMessages = useNewMessages();
  const applications = useMyJobApplications();
  const matches = useMatchingJobs(bestJobs);
  const saved = useSavedItems();
  const asked = useAdviceRequests();
  const [job, setJob] = useState<Job | null>(null);
  const [application, setApplication] = useState<JobApplication | null>(null);

  return (
    <>
      <QueryState
        queries={[profile, newMessages, applications, matches, saved, asked]}
        skeleton={<DashboardSkeleton />}
      >
        {() => {
          const me = profile.data!;
          const unread = newMessages.data!.meta.total;
          const active = applications.data!.filter(
            (a) => a.status !== "WITHDRAWN",
          );
          const shortlisted = active.filter(isShortlisted);
          const interview = shortlisted.find((a) => a.status === "INTERVIEW");
          const waiting = asked.data!.filter((r) => r.status === "PENDING");
          const todo = unread + shortlisted.length + waiting.length;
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
                    "Fill in your CV so employers can choose you."
                  )
                }
              >
                <ButtonLink href={`${base}/jobs`} variant="outline">
                  Find jobs
                </ButtonLink>
              </PageHead>

              <PersonNotice
                profile={me}
                editHref={`${base}/cv`}
                editLabel="Edit CV"
              />

              <WorkCards
                cards={[
                  {
                    label: "Shortlisted",
                    count: shortlisted.length,
                    text: interview
                      ? `Interview with ${interview.job.employer.name}`
                      : shortlisted.length
                        ? `${shortlisted[0].job.employer.name} may call you`
                        : "No employer has picked you yet",
                    href: `${base}/applications?tab=shortlisted`,
                  },
                  {
                    label: "New messages",
                    count: unread,
                    text: unread
                      ? `Newest ${recently(newMessages.data!.items[0].createdAt)}`
                      : "You have read them all",
                    href: `${base}/messages`,
                  },
                  {
                    label: "Jobs that fit you",
                    count: matches.data!.meta.total,
                    text: me.skills.length
                      ? "They ask for your skills"
                      : "Add your skills to see them",
                    href: `${base}/jobs`,
                  },
                  savedJobsCard(saved.data!, base),
                ]}
              />

              <Panel
                title="Where your applications are"
                href={active.length ? `${base}/applications` : undefined}
                linkLabel="All applications"
              >
                {active.length ? (
                  <ApplicationBoard
                    applications={active}
                    base={base}
                    onView={setApplication}
                  />
                ) : (
                  <Nothing>
                    You have no applications yet. Apply for a job and follow it
                    here.
                  </Nothing>
                )}
              </Panel>

              <div className="grid items-start gap-4.5 xl:grid-cols-[minmax(0,1fr)_330px]">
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
                          aside={
                            <span className="max-sm:hidden">
                              <Tag tone="good">
                                {
                                  j.skills.filter((s) => me.skills.includes(s))
                                    .length
                                }{" "}
                                of {countOf(j.skills.length, "skill")}
                              </Tag>
                            </span>
                          }
                          onView={() => setJob(j)}
                        />
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted">
                      {me.skills.length
                        ? "No other open jobs ask for your skills right now."
                        : "Add skills to your CV and we will show the jobs that ask for them."}
                    </p>
                  )}
                </Box>
                <div className="grid gap-4.5">
                  <Box title="My CV" href={`${base}/cv`} link="Open">
                    <CvProgress profile={me} onlyMissing />
                  </Box>
                  <Mentors />
                </div>
              </div>
            </>
          );
        }}
      </QueryState>
      {/* Outside the content, so they can close by themselves after a change. */}
      <JobPanel job={job} base={base} onClose={() => setJob(null)} />
      <ApplicationPanel
        application={application}
        onClose={() => setApplication(null)}
      />
    </>
  );
}

/** Who wants this person's advice, then their own mentor. */
function Mentors() {
  const sent = useMentorRequests();
  const received = useAdviceRequests();
  return (
    <Box title="Mentors" href={`${base}/mentors`} link="See all">
      <QueryState queries={[sent, received]}>
        {() => {
          const lines = [
            ...received
              .data!.filter((r) => r.status === "PENDING")
              .map((r) => ({
                id: r.id,
                name: r.mentee.name,
                text: `Asks you about: ${r.topic}`,
                tab: "advise",
              })),
            ...sent
              .data!.filter(
                (r) => r.status === "ACCEPTED" || r.status === "PENDING",
              )
              .map((r) => ({
                id: r.id,
                name: r.mentor.name,
                text:
                  r.status === "ACCEPTED"
                    ? "Accepted your request"
                    : "Has not answered yet",
                tab: "sent",
              })),
          ].slice(0, 3);
          return lines.length ? (
            <ul className="-mb-4 divide-y divide-line border-t border-line">
              {lines.map((l) => (
                <Item
                  key={l.id}
                  icon={<Initials name={l.name} />}
                  title={l.name}
                  text={l.text}
                  href={`${base}/mentors?tab=${l.tab}`}
                />
              ))}
            </ul>
          ) : (
            <p className="text-muted">
              Ask someone with experience for advice, or offer yours.
            </p>
          );
        }}
      </QueryState>
    </Box>
  );
}
