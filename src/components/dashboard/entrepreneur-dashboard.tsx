"use client";
import { Landmark } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { textLink } from "@/components/site/section";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { ButtonLink } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { DashboardSkeleton } from "@/components/ui/skeleton";
import { useMyBusinesses } from "@/hooks/queries/use-businesses";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useEnquiries, useNewMessages } from "@/hooks/queries/use-enquiries";
import {
  useMyApplications,
  useOpenProgrammes,
} from "@/hooks/queries/use-funding";
import { useMentorRequests } from "@/hooks/queries/use-mentorship";
import { useMyTraining } from "@/hooks/queries/use-training";
import {
  formatDate,
  formatNaira,
  formatRecent,
  greeting,
  joined,
  recently,
} from "@/lib/format";
import type { EnquiryFilter } from "@/interfaces/enquiry.interface";
import type {
  FundingApplication,
  FundingProgramme,
  FundingStatus,
} from "@/interfaces/funding.interface";
import { ApplicationProgress } from "./application-progress";
import { inProgress, sentAt } from "./application-status";
import { BusinessJourney, journeyStages } from "./business-journey";
import { Box, IconBox, Initials, Item, PageHead, Panel } from "./parts";
import { ProgrammeModal } from "./programme-modal";
import { BusinessNotice } from "./verification-notice";
import { WorkCards } from "./work-cards";

const base = "/dashboard/entrepreneur";
const latestMessages: EnquiryFilter = { status: "", page: 1, limit: 3 };

export function EntrepreneurDashboard() {
  const { data: user } = useCurrentUser();
  const businesses = useMyBusinesses();
  const applications = useMyApplications();
  const programmes = useOpenProgrammes();
  const enquiries = useEnquiries(latestMessages);
  const newMessages = useNewMessages();
  const training = useMyTraining();
  const mentors = useMentorRequests();
  const [viewing, setViewing] = useState<FundingProgramme | null>(null);

  return (
    <QueryState
      queries={[
        businesses,
        applications,
        programmes,
        enquiries,
        newMessages,
        training,
        mentors,
      ]}
      skeleton={<DashboardSkeleton />}
    >
      {() => {
        const business = businesses.data![0];
        const mine = applications.data!;
        const open = programmes.data!.filter(
          (p) => !mine.some((a) => a.programme.id === p.id),
        );
        const drafts = mine.filter((a) => a.status === "DRAFT");
        const draftCloses = programmes.data!.find(
          (p) => p.id === drafts[0]?.programme.id,
        )?.closesAt;
        const reviewing = mine.filter(inProgress);
        const unread = newMessages.data!.meta.total;
        const todo = unread + drafts.length;
        const latest = mine.find((a) => a.status !== "DRAFT");
        return (
          <>
            <PageHead
              title={`${greeting()}, ${user?.fullName.split(" ")[0]}`}
              intro={
                business ? (
                  <>
                    {business.name}
                    <VerifiedBadge status={business.verification} />{" "}
                    {joined(", ", business.category, business.community)}.{" "}
                    {todo
                      ? `${todo} ${todo === 1 ? "thing needs" : "things need"} action.`
                      : "Nothing is waiting for you."}
                  </>
                ) : (
                  "You have not added a business yet."
                )
              }
            >
              <ButtonLink href={`${base}/funding`} variant="outline">
                Find funding
              </ButtonLink>
            </PageHead>

            {business && (
              <BusinessNotice
                status={business.verification}
                editHref={`${base}/business`}
              />
            )}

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
                  label:
                    drafts.length === 1
                      ? "Draft to finish"
                      : "Drafts to finish",
                  count: drafts.length,
                  text: !drafts.length
                    ? "Nothing to finish"
                    : draftCloses
                      ? `Closes ${formatDate(draftCloses)}`
                      : `Started ${recently(drafts[0].history[0].at)}`,
                  href: `${base}/applications?tab=drafts`,
                },
                {
                  label: "In progress",
                  count: reviewing.length,
                  text: reviewing.length
                    ? `Funding, sent ${recently(sentAt(reviewing[0])!)}`
                    : "No application is being checked",
                  href: `${base}/applications?tab=progress`,
                },
                {
                  label: "Open programmes",
                  count: open.length,
                  text: open.length
                    ? "You have not applied yet"
                    : "Nothing new right now",
                  href: `${base}/funding`,
                },
              ]}
            />

            {latest && <FundingPanel application={latest} />}

            <Panel title="Your business journey">
              <BusinessJourney
                stages={journeyStages({
                  business,
                  applications: mine,
                  training: training.data!,
                  mentors: mentors.data!,
                })}
              />
            </Panel>

            <div className="grid items-start gap-4.5 xl:grid-cols-2">
              <Box
                title="Latest messages"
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
                          <>
                            {e.status === "NEW" && (
                              <span className="mr-2 font-semibold text-forest">
                                New
                              </span>
                            )}
                            {formatRecent(e.createdAt)}
                          </>
                        }
                      />
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">
                    Messages from customers appear here.{" "}
                    {business?.isPublic === false &&
                      "Show your business in the public directory so they can find you."}
                  </p>
                )}
              </Box>
              <Box
                title="Funding open to you"
                href={`${base}/funding`}
                link="All funding"
              >
                {open.length ? (
                  <ul className="-mb-4 divide-y divide-line border-t border-line">
                    {open.slice(0, 3).map((p) => (
                      <Item
                        key={p.id}
                        icon={<IconBox icon={Landmark} />}
                        title={p.name}
                        text={`Up to ${formatNaira(p.maxAmount)}`}
                        aside={
                          p.closesAt
                            ? `Closes ${formatDate(p.closesAt)}`
                            : "Open all year"
                        }
                        onOpen={() => setViewing(p)}
                      />
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">
                    There are no other open programmes right now.
                  </p>
                )}
              </Box>
            </div>
            <ProgrammeModal
              programme={viewing}
              base={base}
              onClose={() => setViewing(null)}
            />
          </>
        );
      }}
    </QueryState>
  );
}

const headlines: Record<
  Exclude<FundingStatus, "DRAFT">,
  (amount: string) => string
> = {
  SUBMITTED: (amount) => `Your request for ${amount} is sent`,
  UNDER_REVIEW: (amount) => `${amount} is under review`,
  SHORTLISTED: (amount) => `Your request for ${amount} is shortlisted`,
  APPROVED: (amount) => `${amount} is approved`,
  REJECTED: () => "This application was not approved",
};

/** The latest application that was sent. */
function FundingPanel({ application: a }: { application: FundingApplication }) {
  if (a.status === "DRAFT") return null;
  const note = a.history.at(-1)?.note;
  return (
    <section
      aria-label="Latest application"
      className="on-dark rounded bg-forest p-5 text-white"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <div>
          <p className="text-sm text-white/85">
            {a.programme.name}, {a.reference}
          </p>
          <h2 className="mt-0.5 font-display text-[25px] leading-tight font-bold tracking-[-0.02em]">
            {headlines[a.status](formatNaira(a.amountRequested ?? 0))}
          </h2>
        </div>
        <Link
          href={`${base}/applications`}
          className={`${textLink} text-[15px] text-white`}
        >
          Track application
        </Link>
      </div>
      {note && (
        <p className="mt-4 max-w-3xl border-l-4 border-gold pl-4">{note}</p>
      )}
      <ApplicationProgress history={a.history} onDark />
    </section>
  );
}
