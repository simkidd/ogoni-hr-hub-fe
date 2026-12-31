"use client";
import { Briefcase } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button, ButtonLink } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Drawer } from "@/components/ui/drawer";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { TableSkeleton } from "@/components/ui/skeleton";
import { useWithdrawJob } from "@/hooks/mutations/use-job-actions";
import { useMyJobApplications } from "@/hooks/queries/use-jobs";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { formatRecent, jobPay, recently } from "@/lib/format";
import type { JobApplication } from "@/interfaces/job.interface";
import { EmployerLine, JobFacts } from "./job-panel";
import { IconBox, Nothing, PageHead, Tag, type Tone } from "./parts";
import { PanelBody, PanelHead, Part } from "./record-parts";

type Status = JobApplication["status"];
export const jobStatuses: Record<
  Status,
  [label: string, tone: Tone, next: string]
> = {
  SUBMITTED: [
    "Sent",
    "plain",
    "The employer has your application. The answer shows here.",
  ],
  SHORTLISTED: [
    "Shortlisted",
    "now",
    "The employer likes your application and may call or email you. Keep your phone on.",
  ],
  INTERVIEW: [
    "Interview",
    "now",
    "The employer wants to meet you. They will call or email you with the time and place.",
  ],
  HIRED: [
    "Hired",
    "done",
    "The employer chose you. They will call or email you about when to start.",
  ],
  REJECTED: [
    "Not selected",
    "bad",
    "The employer chose someone else. You can still apply for their other jobs.",
  ],
  WITHDRAWN: ["Withdrawn", "plain", "You took this application back."],
};

/** The employer picked this person and may contact them. */
export const isShortlisted = ({ status }: JobApplication) =>
  status === "SHORTLISTED" || status === "INTERVIEW";
const isWaiting = ({ status }: JobApplication) => status === "SUBMITTED";

const tabs = {
  "": { label: "All", has: () => true },
  waiting: { label: "Waiting", has: isWaiting },
  shortlisted: { label: "Shortlisted", has: isShortlisted },
  finished: {
    label: "Finished",
    has: (a) => !isWaiting(a) && !isShortlisted(a),
  },
} satisfies Record<
  string,
  { label: string; has: (a: JobApplication) => boolean }
>;
type Tab = keyof typeof tabs;

export function JobApplications({ base }: { base: string }) {
  const applications = useMyJobApplications();
  const {
    filter: { tab },
    change,
  } = useUrlFilter<{ tab: Tab }>(
    { tab: "" },
    { tab: oneOf(Object.keys(tabs)) },
  );
  const [selected, setSelected] = useState<JobApplication | null>(null);
  const all = applications.data ?? [];
  return (
    <>
      <PageHead title="Applications" intro="Jobs you applied for.">
        <ButtonLink href={`${base}/jobs`} variant="outline">
          Find jobs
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
            <RecordTable
              columns={["Job", "Employer", "Pay", "Sent", "Status"]}
              rows={shown.map((a) => {
                const [label, tone] = jobStatuses[a.status];
                return {
                  id: a.id,
                  cells: [
                    a.job.title,
                    a.job.employer.name,
                    jobPay(a.job),
                    formatRecent(a.submittedAt),
                    <Tag key="status" tone={tone}>
                      {label}
                    </Tag>,
                  ],
                  actions: (
                    <Button
                      type="button"
                      variant="outline"
                      aria-label={`View ${a.job.title}`}
                      onClick={() => setSelected(a)}
                    >
                      View
                    </Button>
                  ),
                };
              })}
            />
          ) : (
            <Nothing>
              {all.length
                ? "No applications here."
                : "You have not applied for a job yet. Open a job to begin."}
            </Nothing>
          );
        }}
      </QueryState>
      <ApplicationPanel
        application={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}

/** One application, with withdrawing it. */
export function ApplicationPanel({
  application: selected,
  onClose,
}: {
  application: JobApplication | null;
  onClose: () => void;
}) {
  const [leaving, setLeaving] = useState(false);
  const withdraw = useWithdrawJob();
  return (
    <>
      <Drawer open={!!selected} onClose={onClose} label="Job application">
        {selected && (
          <Details
            application={selected}
            onClose={onClose}
            onWithdraw={() => setLeaving(true)}
          />
        )}
      </Drawer>
      <ConfirmModal
        open={leaving}
        title="Withdraw your application?"
        text={`${selected?.job.employer.name ?? "The employer"} will no longer see it. You can apply again while the job is open.`}
        confirmLabel="Withdraw"
        danger
        pending={withdraw.isPending}
        onClose={() => setLeaving(false)}
        onConfirm={() =>
          selected &&
          withdraw.mutate(selected.id, {
            onSuccess: () => {
              toast.success("Application withdrawn.");
              setLeaving(false);
              onClose();
            },
          })
        }
      />
    </>
  );
}

function Details({
  application: a,
  onClose,
  onWithdraw,
}: {
  application: JobApplication;
  onClose: () => void;
  onWithdraw: () => void;
}) {
  const [label, tone, next] = jobStatuses[a.status];
  return (
    <>
      <PanelHead
        icon={<IconBox icon={Briefcase} />}
        title={a.job.title}
        text={<EmployerLine job={a.job} />}
        onClose={onClose}
      />
      <PanelBody>
        <Part>
          <div className="flex items-center justify-between gap-4">
            <Tag tone={tone}>{label}</Tag>
            <span className="text-sm text-muted">
              Sent {recently(a.submittedAt)}
            </span>
          </div>
          <p className="mt-3">{next}</p>
        </Part>
        <JobFacts job={a.job} />
      </PanelBody>
      {(isWaiting(a) || isShortlisted(a)) && (
        <div className="border-t border-rule px-5 py-4 sm:px-6">
          <Button type="button" variant="outline" onClick={onWithdraw}>
            Withdraw application
          </Button>
        </div>
      )}
    </>
  );
}
