"use client";
import { Landmark } from "lucide-react";
import Link from "next/link";
import { textLink } from "@/components/site/section";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { ButtonLink } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { useMyBusinesses } from "@/hooks/queries/use-businesses";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useEnquiries } from "@/hooks/queries/use-enquiries";
import {
  useMyApplications,
  useOpenProgrammes,
} from "@/hooks/queries/use-funding";
import { useMentorRequests } from "@/hooks/queries/use-mentorship";
import { useMyTraining } from "@/hooks/queries/use-training";
import { formatDate, formatNaira, formatRecent, joined } from "@/lib/format";
import type {
  FundingApplication,
  FundingProgramme,
  FundingStatus,
} from "@/interfaces/funding.interface";
import { ApplicationProgress } from "./application-progress";
import { BusinessJourney, journeyStages } from "./business-journey";
import {
  IconBox,
  Initials,
  Item,
  ItemList,
  Nothing,
  PageHead,
  Panel,
} from "./parts";
import { BusinessNotice } from "./verification-notice";

const base = "/dashboard/entrepreneur";

export function EntrepreneurDashboard() {
  const { data: user } = useCurrentUser();
  const businesses = useMyBusinesses();
  const applications = useMyApplications();
  const programmes = useOpenProgrammes();
  const enquiries = useEnquiries(1, 3);
  const training = useMyTraining();
  const mentors = useMentorRequests();
  const queries = [
    businesses,
    applications,
    programmes,
    enquiries,
    training,
    mentors,
  ];

  return (
    <QueryState queries={queries}>
      {() => {
        const business = businesses.data![0];
        const mine = applications.data!;
        const open = programmes.data!.filter(
          (p) => !mine.some((a) => a.programme.id === p.id),
        );
        return (
          <>
            <PageHead
              title={
                <>
                  Welcome, {user?.fullName.split(" ")[0]}
                  {business && <VerifiedBadge status={business.verification} />}
                </>
              }
              intro={
                business
                  ? joined(
                      ", ",
                      business.name,
                      business.category.toLowerCase(),
                      business.community,
                    )
                  : "You have not added a business yet."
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

            <FundingPanel
              latest={mine.find((a) => a.status !== "DRAFT")}
              open={open}
            />

            <div className="grid items-start gap-7 xl:grid-cols-2 xl:gap-5">
              <Panel
                title="Latest messages"
                href={`${base}/messages`}
                linkLabel="All messages"
              >
                {enquiries.data!.items.length ? (
                  <ItemList>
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
                  </ItemList>
                ) : (
                  <Nothing>
                    Messages from customers appear here.{" "}
                    {business?.isPublic === false &&
                      "Show your business in the public directory so they can find you."}
                  </Nothing>
                )}
              </Panel>
              <Panel
                title="Funding open to you"
                href={`${base}/funding`}
                linkLabel="All funding"
              >
                {open.length ? (
                  <ItemList>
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
                        href={`/funding/${p.id}`}
                      />
                    ))}
                  </ItemList>
                ) : (
                  <Nothing>
                    There are no other open programmes right now.
                  </Nothing>
                )}
              </Panel>
            </div>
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

/** The latest application, or an invitation to send the first one. */
function FundingPanel({
  latest,
  open,
}: {
  latest?: FundingApplication;
  open: FundingProgramme[];
}) {
  const status = latest?.status;
  const note = latest?.history.at(-1)?.note;
  return (
    <section className="on-dark rounded bg-forest p-5 text-white sm:p-7">
      {latest && status && status !== "DRAFT" ? (
        <>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <p className="text-sm text-white/85">Funding application</p>
              <h2 className="mt-1 font-display text-[26px] leading-tight font-bold tracking-[-0.02em]">
                {headlines[status](formatNaira(latest.amountRequested ?? 0))}
              </h2>
              <p className="mt-1.5 text-white/85">
                {latest.programme.name}, reference {latest.reference}
              </p>
            </div>
            <Link
              href={`${base}/applications`}
              className={`${textLink} text-white`}
            >
              Track application
            </Link>
          </div>
          {note && (
            <p className="mt-4 max-w-3xl border-l-4 border-gold pl-4">{note}</p>
          )}
          <ApplicationProgress history={latest.history} onDark />
        </>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
          <div>
            <h2 className="font-display text-[26px] leading-tight font-bold tracking-[-0.02em]">
              {open.length
                ? `${open.length} funding ${open.length === 1 ? "programme is" : "programmes are"} open`
                : "No funding programmes are open"}
            </h2>
            <p className="mt-1.5 text-white/85">
              You have not submitted an application yet.
            </p>
          </div>
          <ButtonLink href={`${base}/funding`} variant="onDark">
            See programmes
          </ButtonLink>
        </div>
      )}
    </section>
  );
}
