"use client";
import { Briefcase } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PageButtons } from "@/components/dashboard/page-buttons";
import { IconBox, Nothing, PageHead, Tag } from "@/components/dashboard/parts";
import {
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Drawer } from "@/components/ui/drawer";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { RowMenu, type RowAction } from "@/components/ui/row-menu";
import { TableSkeleton } from "@/components/ui/skeleton";
import { usePostJob } from "@/hooks/mutations/use-hiring-actions";
import { useCompany } from "@/hooks/queries/use-company";
import { useMyJobs } from "@/hooks/queries/use-hiring";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { jobDeadline, jobPay, jobTypes, joined } from "@/lib/format";
import { hasEnded, jobStates } from "@/lib/hiring";
import type { MyJob } from "@/interfaces/job.interface";
import { AddCompany } from "./my-company";
import { JobFormModal, type JobEdit } from "./job-form";
import { hiringCells, hiringColumns } from "./hiring-cells";
import { Tags } from "./skill-lists";

const states = Object.keys(jobStates) as MyJob["status"][];
const applicantsOf = (id: string) => `/employer/applicants?jobId=${id}`;

export function MyJobs() {
  const jobs = useMyJobs();
  const company = useCompany();
  const {
    filter: { state, page, limit },
    change,
  } = useUrlFilter<{
    state: MyJob["status"] | "";
    page: number;
    limit: number;
  }>({ state: "", page: 1, limit: 10 }, { state: oneOf(states) });
  const [edit, setEdit] = useState<JobEdit | null>(null);
  const [viewed, setViewed] = useState<MyJob | null>(null);
  const [switching, setSwitching] = useState<MyJob | null>(null);
  const all = jobs.data ?? [];

  /** Shows a job on the jobs page, or takes it away. */
  const switchFor = (job: MyJob): RowAction =>
    job.status === "OPEN"
      ? { label: "Close job", danger: true, onClick: () => setSwitching(job) }
      : job.status === "DRAFT"
        ? { label: "Post job", onClick: () => setEdit({ job }) }
        : {
            label: "Open again",
            onClick: () =>
              hasEnded(job)
                ? setEdit({ job, reopen: true })
                : setSwitching(job),
          };

  return (
    <>
      <PageHead title="Jobs" intro="The jobs you posted, newest first.">
        {company.data && (
          <Button type="button" onClick={() => setEdit({})}>
            Post a job
          </Button>
        )}
      </PageHead>
      <FilterTabs
        value={state}
        onChange={(state) => change({ state })}
        tabs={[
          { value: "" as const, label: "All", count: jobs.data?.length },
          ...states.map((value) => ({
            value,
            label: jobStates[value][0],
            count: jobs.data && all.filter((j) => j.status === value).length,
          })),
        ]}
      />
      <QueryState
        queries={[jobs, company]}
        skeleton={<TableSkeleton rows={5} />}
      >
        {() => {
          if (!company.data) return <AddCompany />;
          const shown = all.filter((j) => !state || j.status === state);
          const totalPages = Math.max(1, Math.ceil(shown.length / limit));
          const at = Math.min(page, totalPages);
          return shown.length ? (
            <RecordTable
              columns={["Job", ...hiringColumns, "Status"]}
              rows={shown.slice((at - 1) * limit, at * limit).map((job) => {
                const [label, tone] = jobStates[job.status];
                return {
                  id: job.id,
                  cells: [
                    job.title,
                    ...hiringCells(job),
                    <Tag key="state" tone={tone}>
                      {label}
                    </Tag>,
                  ],
                  actions: (
                    <RowMenu
                      name={job.title}
                      actions={[
                        ...(job.status === "DRAFT"
                          ? []
                          : [
                              {
                                label: "See applicants",
                                href: applicantsOf(job.id),
                              },
                            ]),
                        {
                          label: "View details",
                          onClick: () => setViewed(job),
                        },
                        { label: "Edit", onClick: () => setEdit({ job }) },
                        switchFor(job),
                      ]}
                    />
                  ),
                };
              })}
              footer={
                <PageButtons
                  meta={{ page: at, limit, total: shown.length, totalPages }}
                  onPage={(page) => change({ page })}
                />
              }
            />
          ) : (
            <Nothing>
              {all.length
                ? "No jobs here."
                : "You have not posted a job yet. Post one and people can apply today."}
            </Nothing>
          );
        }}
      </QueryState>
      <Drawer open={!!viewed} onClose={() => setViewed(null)} label="Job">
        {viewed && (
          <Details
            job={viewed}
            onClose={() => setViewed(null)}
            onEdit={() => {
              setViewed(null);
              setEdit({ job: viewed });
            }}
          />
        )}
      </Drawer>
      <JobFormModal
        edit={edit}
        place={company.data?.location}
        onClose={() => setEdit(null)}
      />
      <SwitchModal job={switching} onClose={() => setSwitching(null)} />
    </>
  );
}

/** Asks before closing an open job or opening a closed one. */
function SwitchModal({
  job,
  onClose,
}: {
  job: MyJob | null;
  onClose: () => void;
}) {
  const save = usePostJob();
  const closing = job?.status === "OPEN";
  return (
    <ConfirmModal
      open={!!job}
      title={
        job
          ? `${closing ? "Close" : "Open"} ${job.title}${closing ? "" : " again"}?`
          : ""
      }
      text={
        closing
          ? "Nobody can apply any more. You can still answer the people who did."
          : "People see it on the jobs page and can apply."
      }
      confirmLabel={closing ? "Close job" : "Open again"}
      danger={closing}
      pending={save.isPending}
      onClose={onClose}
      onConfirm={() =>
        job &&
        save.mutate(
          { id: job.id, status: closing ? "CLOSED" : "OPEN" },
          {
            onSuccess: () => {
              toast.success(
                `${job.title} is ${closing ? "closed" : "open again"}.`,
              );
              onClose();
            },
          },
        )
      }
    />
  );
}

function Details({
  job,
  onClose,
  onEdit,
}: {
  job: MyJob;
  onClose: () => void;
  onEdit: () => void;
}) {
  const [label, tone] = jobStates[job.status];
  return (
    <>
      <PanelHead
        icon={<IconBox icon={Briefcase} />}
        title={job.title}
        text={joined(", ", job.category, job.location)}
        onClose={onClose}
      />
      <PanelBody>
        <Part>
          <Tag tone={tone}>{label}</Tag>
        </Part>
        <Part>
          <Facts
            rows={[
              ["Pay", jobPay(job)],
              ["Type", jobTypes[job.type]],
              ["People needed", String(job.openings)],
              ["Hired", String(job.applicationsByStatus.HIRED)],
              ["Applied", String(job.applications)],
              ["Closes", jobDeadline(job)],
            ]}
          />
        </Part>
        {job.skills.length > 0 && (
          <Part title="Skills you ask for">
            <Tags items={job.skills} />
          </Part>
        )}
        <Part title="The work">
          <p className="break-words whitespace-pre-line">{job.description}</p>
        </Part>
        {job.requirements && (
          <Part title="Requirements">
            <p className="break-words whitespace-pre-line">
              {job.requirements}
            </p>
          </Part>
        )}
      </PanelBody>
      <div className="flex gap-2.5 border-t border-rule px-5 py-4 sm:px-6">
        {job.status !== "DRAFT" && (
          <ButtonLink
            href={applicantsOf(job.id)}
            variant="outline"
            className="flex-1"
          >
            See applicants
          </ButtonLink>
        )}
        <Button type="button" className="flex-1" onClick={onEdit}>
          Edit
        </Button>
      </div>
    </>
  );
}
