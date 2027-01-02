"use client";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { DetailsSkeleton, TableSkeleton } from "@/components/ui/skeleton";
import {
  useFundingApplication,
  useMyApplications,
} from "@/hooks/queries/use-funding";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { formatNaira, formatRecent, joined } from "@/lib/format";
import type {
  FundingApplication,
  FundingStatus,
} from "@/interfaces/funding.interface";
import { ApplicationProgress } from "./application-progress";
import { applicationStatuses, inProgress, sentAt } from "./application-status";
import { Nothing, PageHead, Tag } from "./parts";
import { ProgrammeModal } from "./programme-modal";
import { Documents, PanelBody, PanelHead, Part } from "./record-parts";

const tabs = {
  "": { label: "All", has: () => true },
  drafts: { label: "Drafts", has: (a) => a.status === "DRAFT" },
  progress: { label: "In progress", has: inProgress },
  decided: {
    label: "Decided",
    has: (a) => a.status === "APPROVED" || a.status === "REJECTED",
  },
} satisfies Record<
  string,
  { label: string; has: (a: FundingApplication) => boolean }
>;
type Tab = keyof typeof tabs;

const amount = (n: number | null) =>
  n === null ? "Not given" : formatNaira(n);

export function FundingApplications() {
  const applications = useMyApplications();
  const {
    filter: { tab },
    change,
  } = useUrlFilter<{ tab: Tab }>(
    { tab: "" },
    { tab: oneOf(Object.keys(tabs)) },
  );
  const all = applications.data ?? [];
  return (
    <>
      <PageHead title="Applications" intro="Your funding requests and drafts.">
        <ButtonLink href="/dashboard/entrepreneur/funding" variant="outline">
          Find funding
        </ButtonLink>
      </PageHead>
      <FilterTabs
        value={tab}
        onChange={(tab) => change({ tab })}
        tabs={(Object.keys(tabs) as Tab[]).map((value) => ({
          value,
          label: tabs[value].label,
          count: applications.data && all.filter(tabs[value].has).length,
        }))}
      />
      <QueryState
        queries={[applications]}
        skeleton={<TableSkeleton rows={3} />}
      >
        {() => {
          const shown = all.filter(tabs[tab].has);
          return shown.length ? (
            <FundingTable applications={shown} />
          ) : (
            <Nothing>
              {all.length
                ? "No applications here."
                : "You have not started an application yet. Open a programme to begin."}
            </Nothing>
          );
        }}
      </QueryState>
    </>
  );
}

/** Applications with their status. "View" opens the details beside the page. */
export function FundingTable({
  applications,
}: {
  applications: FundingApplication[];
}) {
  const [selected, setSelected] = useState<FundingApplication | null>(null);
  return (
    <>
      <RecordTable
        columns={["Programme", "Business", "Amount", "Sent", "Status"]}
        rows={applications.map((a) => {
          const [label, tone] = applicationStatuses[a.status];
          const sent = sentAt(a);
          return {
            id: a.id,
            cells: [
              a.programme.name,
              a.business.name,
              amount(a.amountRequested),
              sent ? formatRecent(sent) : "Not sent",
              <Tag key="status" tone={tone}>
                {label}
              </Tag>,
            ],
            actions:
              a.status === "DRAFT" ? (
                <ButtonLink
                  href={`/applications/${a.id}`}
                  aria-label={`Finish draft: ${a.programme.name}`}
                >
                  Finish
                </ButtonLink>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  aria-label={`View ${a.programme.name}`}
                  onClick={() => setSelected(a)}
                >
                  View
                </Button>
              ),
          };
        })}
      />
      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        label="Funding application"
      >
        {selected && (
          <Details application={selected} onClose={() => setSelected(null)} />
        )}
      </Drawer>
    </>
  );
}

const next: Partial<Record<FundingStatus, string>> = {
  SUBMITTED:
    "A reviewer will open your application. Each step shows here when it happens.",
  UNDER_REVIEW:
    "A reviewer is checking your business and documents. You will see the answer here.",
  SHORTLISTED:
    "Your application passed the first check. The decision comes next, and you will see it here.",
  REJECTED: "You can apply for another programme.",
};

function Details({
  application: a,
  onClose,
}: {
  application: FundingApplication;
  onClose: () => void;
}) {
  // The list has everything except the documents.
  const details = useFundingApplication(a.id);
  const [viewing, setViewing] = useState(false);
  const note = a.history.at(-1)?.note;
  return (
    <>
      <PanelHead
        title={
          a.amountRequested === null
            ? "Funding application"
            : `${formatNaira(a.amountRequested)} requested`
        }
        text={joined(", ", a.programme.name, a.reference)}
        onClose={onClose}
      />
      <PanelBody>
        <div className="pb-5">
          <ApplicationProgress history={a.history} />
          {note && (
            <p className="mt-4 border-l-4 border-gold pl-4 text-[15px]">
              <span className="font-semibold">Note from the reviewer:</span>{" "}
              {note}
            </p>
          )}
        </div>
        {next[a.status] && (
          <Part title="What happens next">
            <p>{next[a.status]}</p>
          </Part>
        )}
        <Part title="What the money is for">
          <p>{a.purpose ?? "Not given."}</p>
        </Part>
        <Part title="Documents you sent">
          <QueryState queries={[details]} skeleton={<DetailsSkeleton />}>
            {() => <Documents documents={details.data!.documents} />}
          </QueryState>
        </Part>
      </PanelBody>
      <div className="border-t border-rule px-5 py-4 sm:px-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => setViewing(true)}
        >
          View programme
        </Button>
      </div>
      <ProgrammeModal
        programme={viewing ? a.programme : null}
        onClose={() => setViewing(false)}
      />
    </>
  );
}
