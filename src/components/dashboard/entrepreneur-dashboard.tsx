"use client";
import Link from "next/link";
import { RecordList, RecordRow } from "@/components/site/record-list";
import { detailGrid, textLink } from "@/components/site/section";
import { Verified } from "@/components/site/talent-card";
import { ButtonLink } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { useMyBusinesses } from "@/hooks/queries/use-businesses";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import {
  useMyApplications,
  useOpenProgrammes,
} from "@/hooks/queries/use-funding";
import { useSupport } from "@/hooks/queries/use-support";
import { formatDate, formatNaira, fundingDeadline, joined } from "@/lib/format";
import type { MyBusiness } from "@/interfaces/business.interface";
import type { FundingApplication, FundingProgramme } from "@/interfaces/funding.interface";
import { ApplicationProgress } from "./application-progress";
import { StatRow } from "./stat-row";

const h2 =
  "font-display text-[28px] leading-tight font-semibold tracking-[-0.02em]";

export function EntrepreneurDashboard() {
  const { data: user } = useCurrentUser();
  const businesses = useMyBusinesses();
  const applications = useMyApplications();
  const programmes = useOpenProgrammes();
  return (
    <QueryState queries={[businesses, applications, programmes]}>
      {() => (
        <Content
          firstName={user?.fullName.split(" ")[0] ?? ""}
          business={businesses.data![0]}
          applications={applications.data!}
          open={programmes.data!}
        />
      )}
    </QueryState>
  );
}

function Content({
  firstName,
  business,
  applications,
  open,
}: {
  firstName: string;
  business?: MyBusiness;
  applications: FundingApplication[];
  open: FundingProgramme[];
}) {
  const submitted = applications.filter((a) => a.status !== "DRAFT");
  const approved = submitted
    .filter((a) => a.status === "APPROVED")
    .reduce((sum, a) => sum + (a.amountRequested ?? 0), 0);
  const [featured, ...recommended] = open.filter(
    (p) => !applications.some((a) => a.programme.id === p.id),
  );
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="font-display text-5xl font-bold tracking-[-0.03em]">
            Welcome, {firstName}
          </h1>
          <p className="mt-2 text-lg text-muted">
            {business ? (
              <>
                {joined(
                  ", ",
                  business.name,
                  business.category.toLowerCase(),
                  business.community,
                )}
                . <Verified status={business.verification} noun="business" />
              </>
            ) : (
              <>
                You have not added a business yet.{" "}
                <Link href="/onboarding/entrepreneur" className={textLink}>
                  Add your business
                </Link>
              </>
            )}
          </p>
        </div>
        <ButtonLink href="/funding">Explore funding</ButtonLink>
      </div>

      <StatRow
        stats={[
          [
            String(open.filter((p) => p.type === "GRANT").length),
            "Open grants",
          ],
          [String(open.filter((p) => p.type === "LOAN").length), "Open loans"],
          [String(submitted.length), "Applications submitted"],
          [formatNaira(approved), "Approved funding"],
        ]}
      />

      <YourApplication
        current={submitted[0]}
        draft={applications.find((a) => a.status === "DRAFT")}
      />

      <div className={`${detailGrid} mt-4`}>
        <section>
          <h2 className={`${h2} mb-5`}>Recommended funding</h2>
          {featured ? (
            <div className="on-dark mb-6 bg-forest p-6 text-white sm:p-8">
              <h3 className="font-display text-3xl font-bold tracking-[-0.02em]">
                {featured.name}
              </h3>
              <p className="mt-2 text-white/85">
                {featured.sponsor}. Up to {formatNaira(featured.maxAmount)},{" "}
                {fundingDeadline(featured)}.
              </p>
              <ButtonLink href={`/funding/${featured.id}`} className="mt-5">
                View opportunity
              </ButtonLink>
            </div>
          ) : (
            <p className="text-muted">
              There are no other open programmes right now.
            </p>
          )}
          <RecordList>
            {recommended.map((p) => (
              <RecordRow
                key={p.id}
                title={p.name}
                subtitle={p.sponsor}
                detail={`Up to ${formatNaira(p.maxAmount)}, ${fundingDeadline(p)}`}
                href={`/funding/${p.id}`}
                linkLabel="View"
              />
            ))}
          </RecordList>
        </section>

        <div className="grid gap-10">
          {business && (
            <section>
              <h2 className={`${h2} mb-5`}>Business visibility</h2>
              <StatRow
                columns={2}
                stats={[
                  [String(business.enquiries), "Enquiries"],
                  [String(business.products.length), "Products listed"],
                ]}
              />
              <p className="mt-5">
                {business.isPublic
                  ? "Your business is in the public directory."
                  : "Your business is not in the public directory."}{" "}
                <Link
                  href="/dashboard/entrepreneur/business"
                  className={textLink}
                >
                  Edit business profile
                </Link>
              </p>
            </section>
          )}
          <Grow />
        </div>
      </div>
    </>
  );
}

function YourApplication({
  current,
  draft,
}: {
  current?: FundingApplication;
  draft?: FundingApplication;
}) {
  return (
    <section className="border border-rule bg-white p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        <div>
          <h2 className={h2}>Your application</h2>
          <p className="mt-1 text-muted">
            {current
              ? `${current.programme.name}, ${formatNaira(current.amountRequested ?? 0)} requested. Reference ${current.reference}.`
              : "You have not submitted an application yet."}
          </p>
        </div>
        {current && (
          <Link href="/applications/tracking" className={textLink}>
            Track application
          </Link>
        )}
      </div>
      {current && <ApplicationProgress history={current.history} />}
      {draft && (
        <p className="mt-7 border-t border-rule pt-5">
          You {current ? "also " : ""}have a draft for {draft.programme.name}.{" "}
          <Link href="/applications/new/applicant" className={textLink}>
            Continue draft
          </Link>
        </p>
      )}
    </section>
  );
}

/** Extra help. The dashboard still works when this part cannot load. */
function Grow() {
  const { data } = useSupport();
  if (!data || (!data.training.length && !data.mentors)) return null;
  return (
    <section>
      <h2 className={`${h2} mb-5`}>Grow your business</h2>
      <RecordList>
        {data.training.map((t) => (
          <RecordRow
            key={t.id}
            title={t.title}
            subtitle={joined(
              ", ",
              t.provider,
              t.startsAt && `starts ${formatDate(t.startsAt)}`,
            )}
          />
        ))}
        {data.mentors > 0 && (
          <RecordRow
            title="Mentorship"
            subtitle={`${data.mentors} ${data.mentors === 1 ? "mentor is" : "mentors are"} taking requests`}
          />
        )}
      </RecordList>
    </section>
  );
}
