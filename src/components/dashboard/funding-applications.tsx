"use client";
import { ButtonLink } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { useMyApplications } from "@/hooks/queries/use-funding";
import { formatDate, formatNaira, joined } from "@/lib/format";
import type { FundingApplication } from "@/interfaces/funding.interface";
import { ApplicationProgress } from "./application-progress";
import { applicationStatuses } from "./application-status";
import { card, Nothing, PageHead, Tag } from "./parts";

export function FundingApplications() {
  const applications = useMyApplications();
  return (
    <>
      <PageHead
        title="Applications"
        intro="Every funding application from your business, and where it is now."
      >
        <ButtonLink href="/dashboard/entrepreneur/funding" variant="outline">
          Find funding
        </ButtonLink>
      </PageHead>
      <QueryState queries={[applications]}>
        {() =>
          applications.data!.length ? (
            <ul className="grid gap-4">
              {applications.data!.map((a) => (
                <Application key={a.id} application={a} />
              ))}
            </ul>
          ) : (
            <Nothing>
              You have not started an application yet. Open a programme to
              begin.
            </Nothing>
          )
        }
      </QueryState>
    </>
  );
}

function Application({ application: a }: { application: FundingApplication }) {
  const [label, tone] = applicationStatuses[a.status];
  const last = a.history.at(-1);
  const draft = a.status === "DRAFT";
  return (
    <li className={`${card} p-5 sm:p-6`}>
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-2">
        <div>
          <h2 className="font-display text-lg font-semibold tracking-[-0.01em]">
            {a.programme.name}
          </h2>
          <p className="mt-0.5 text-[15px] text-muted">
            {joined(
              ", ",
              a.amountRequested !== null &&
                `${formatNaira(a.amountRequested)} requested`,
              a.business.name,
              `reference ${a.reference}`,
            )}
          </p>
        </div>
        <Tag tone={tone}>{label}</Tag>
      </div>
      {draft ? (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <p className="text-[15px]">
            Started {formatDate(a.history[0].at)}. Nobody sees it until you
            submit it.
          </p>
          <ButtonLink href="/applications/new/applicant">
            Finish draft
          </ButtonLink>
        </div>
      ) : (
        <>
          <ApplicationProgress history={a.history} />
          {last?.note && (
            <p className="mt-5 border-l-4 border-gold pl-4 text-[15px]">
              <span className="font-semibold">Note from the reviewer:</span>{" "}
              {last.note}
            </p>
          )}
        </>
      )}
    </li>
  );
}
