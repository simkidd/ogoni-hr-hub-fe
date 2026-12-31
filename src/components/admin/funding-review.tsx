"use client";
import { useState } from "react";
import { toast } from "sonner";
import { ApplicationProgress } from "@/components/dashboard/application-progress";
import { applicationStatuses } from "@/components/dashboard/application-status";
import { PageHead, Tag } from "@/components/dashboard/parts";
import { sum } from "@/components/layout/staff-menu";
import { textLink } from "@/components/site/section";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { ListFilters } from "@/components/ui/list-filters";
import { MODAL_TOASTER } from "@/components/ui/toaster";
import { QueryState } from "@/components/ui/query-state";
import { DetailsSkeleton } from "@/components/ui/skeleton";
import { useDecideFunding } from "@/hooks/mutations/use-decide-funding";
import {
  useFundingApplication,
  useFundingApplications,
  useManagedProgrammes,
} from "@/hooks/queries/use-funding";
import { useWaitingWork } from "@/hooks/queries/use-reports";
import { isUuid, oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { sentStatuses } from "@/lib/funding-statuses";
import { formatNaira, formatRecent, joined, years } from "@/lib/format";
import type {
  ApplicationFilter,
  SentStatus,
} from "@/interfaces/funding.interface";
import { Decision, type Choice } from "./decision";
import { RecordPages } from "./record-pages";
import {
  Documents,
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";

const no: Choice<SentStatus> = {
  status: "REJECTED",
  label: "Do not approve",
  note: {
    label: "Why is it not approved? They will see this.",
    required: true,
  },
};
/** What a reviewer can do next. A decided application has no next step. */
const nextSteps: Partial<Record<SentStatus, Choice<SentStatus>[]>> = {
  SUBMITTED: [{ status: "UNDER_REVIEW", label: "Start review" }, no],
  UNDER_REVIEW: [{ status: "SHORTLISTED", label: "Shortlist" }, no],
  SHORTLISTED: [
    {
      status: "APPROVED",
      label: "Approve funding",
      note: {
        label: "Note for the applicant (optional). They will see this.",
        required: false,
      },
    },
    no,
  ],
};

const amount = (n: number | null) =>
  n === null ? "No amount" : formatNaira(n);

/** With `programmeId` in the address, it shows the applications for that programme only. */
export function FundingReview() {
  const { filter, change, reset, version } = useUrlFilter<ApplicationFilter>(
    {
      status: "",
      programmeId: "",
      q: "",
      page: 1,
      limit: 10,
    },
    { status: oneOf(sentStatuses), programmeId: isUuid },
    ["status", "programmeId"],
  );
  const { programmeId } = filter;
  const [selected, setSelected] = useState<string | null>(null);
  const applications = useFundingApplications(filter);
  const waiting = useWaitingWork().data;
  // The counts are for all programmes together.
  const counts = programmeId ? undefined : waiting?.applications;
  const programme = useManagedProgrammes().data?.find(
    (p) => p.id === programmeId,
  );
  return (
    <>
      <PageHead
        title="Applications"
        intro={
          programme
            ? `For ${programme.name}, oldest first.`
            : "Funding requests from businesses, oldest first."
        }
      >
        {programmeId && (
          <ButtonLink href="/admin/applications" variant="outline">
            Show all programmes
          </ButtonLink>
        )}
      </PageHead>
      <FilterTabs
        value={filter.status}
        onChange={(status) => change({ status })}
        tabs={[
          { value: "", label: "All", count: counts ? sum(counts) : undefined },
          ...sentStatuses.map((value) => ({
            value,
            label: applicationStatuses[value][0],
            count: counts?.[value],
          })),
        ]}
      />
      <ListFilters
        key={version}
        onReset={reset}
        search={{
          label: "Business or applicant",
          value: filter.q,
          onSearch: (q) => change({ q }),
        }}
      />
      <RecordPages
        query={applications}
        columns={["Business", "Programme", "Amount", "Sent", "Status"]}
        empty={
          filter.q ? "Nothing matches your search." : "No applications here."
        }
        onPage={(page) => change({ page })}
        row={(a) => {
          const open = () => setSelected(a.id);
          const [label, tone] = applicationStatuses[a.status];
          return {
            cells: [
              a.business.name,
              a.programme.name,
              amount(a.amountRequested),
              a.submittedAt && formatRecent(a.submittedAt),
              <Tag key="status" tone={tone}>
                {label}
              </Tag>,
            ],
            actions: (
              <Button
                type="button"
                variant="outline"

                aria-label={`${nextSteps[a.status] ? "Review" : "View"} ${a.business.name}`}
                onClick={open}
              >
                {nextSteps[a.status] ? "Review" : "View"}
              </Button>
            ),
          };
        }}
      />
      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        label="Funding application"
      >
        {selected && (
          <Application
            key={selected}
            id={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </Drawer>
    </>
  );
}

function Application({ id, onClose }: { id: string; onClose: () => void }) {
  const query = useFundingApplication(id);
  const decide = useDecideFunding();
  const a = query.data;
  if (!a)
    return (
      <>
        <PanelHead title="Funding application" text="" onClose={onClose} />
        <PanelBody>
          <QueryState queries={[query]} skeleton={<DetailsSkeleton />}>
            {() => null}
          </QueryState>
        </PanelBody>
      </>
    );
  const choices = nextSteps[a.status];
  const note = a.history.at(-1)?.note;
  return (
    <>
      <PanelHead
        title={`${amount(a.amountRequested)} for ${a.business.name}`}
        text={joined(", ", a.programme.name, a.reference)}
        onClose={onClose}
      />
      <PanelBody>
        <div className="pb-5">
          <ApplicationProgress history={a.history} />
          {note && (
            <p className="mt-4 border-l-4 border-gold pl-4 text-[15px]">
              <span className="font-semibold">Note to the applicant:</span>{" "}
              {note}
            </p>
          )}
        </div>
        <Part title="What the money is for">
          <p>{a.purpose ?? "Not given."}</p>
        </Part>
        <Part title="Applicant">
          <Facts
            rows={[
              ["Name", a.applicant.fullName],
              [
                "Phone",
                <a
                  key="phone"
                  href={`tel:${a.applicant.phone}`}
                  className={textLink}
                >
                  {a.applicant.phone}
                </a>,
              ],
              [
                "Email",
                <a
                  key="email"
                  href={`mailto:${a.applicant.email}`}
                  className={textLink}
                >
                  {a.applicant.email}
                </a>,
              ],
            ]}
          />
        </Part>
        <Part title="Business">
          <Facts
            rows={[
              [
                "Name",
                <>
                  {a.business.name}
                  <VerifiedBadge status={a.business.verificationStatus} />
                </>,
              ],
              ["Category", a.business.category],
              [
                "Operating",
                a.business.yearsOperating !== null &&
                  years(a.business.yearsOperating),
              ],
              ["Employees", a.business.employeeCount?.toString()],
              ["Challenge", a.business.mainChallenge],
              ["About", a.business.description],
              ["Programme limit", formatNaira(a.programme.maxAmount)],
            ]}
          />
        </Part>
        <Part title="Documents">
          <Documents documents={a.documents} />
        </Part>
      </PanelBody>
      {choices && (
        <Decision
          // A new step starts with fresh buttons.
          key={a.status}
          choices={choices}
          pending={decide.isPending ? decide.variables.status : undefined}
          onDecide={(status, text) =>
            decide.mutate(
              { id, status, note: text || null },
              {
                onSuccess: () =>
                  toast.success(
                    `${a.business.name}: ${applicationStatuses[status][0].toLowerCase()}.`,
                    { toasterId: MODAL_TOASTER },
                  ),
              },
            )
          }
        />
      )}
    </>
  );
}
