"use client";
import type { UseMutationResult, UseQueryResult } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Nothing, PageHead, type Tone } from "@/components/dashboard/parts";
import {
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { sum } from "@/components/layout/staff-menu";
import { textLink } from "@/components/site/section";
import { Button, ButtonLink } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Drawer } from "@/components/ui/drawer";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { QueryState } from "@/components/ui/query-state";
import { TableSkeleton } from "@/components/ui/skeleton";
import {
  useDecideScholarship,
  useDecideTraining,
} from "@/hooks/mutations/use-manage-opportunities";
import {
  useManagedScholarships,
  useScholarshipApplicants,
} from "@/hooks/queries/use-scholarships";
import {
  useManagedTraining,
  useTrainingApplicants,
} from "@/hooks/queries/use-training";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import type { PageMeta } from "@/lib/api-response";
import { formatRecent, joined } from "@/lib/format";
import type {
  Applicant,
  ApplicantFilter,
  ApplicantStatus,
  Managed,
} from "@/interfaces/opportunity.interface";
import { Decision, type Choice } from "./decision";
import { RecordPages } from "./record-pages";
import { StateTag } from "./tags";

type Decide = UseMutationResult<
  unknown,
  Error,
  { id: string; status: ApplicantStatus }
>;
/** The decision that says yes: a place on a course, or an award. */
interface Yes {
  label: string;
  done: string;
  text: string;
}

const statusesOf = (
  yes: Yes,
): Record<ApplicantStatus, [label: string, tone: Tone]> => ({
  SUBMITTED: ["New", "now"],
  SHORTLISTED: ["Shortlisted", "good"],
  ACCEPTED: [yes.done, "done"],
  REJECTED: ["Not selected", "bad"],
});
const order: ApplicantStatus[] = [
  "SUBMITTED",
  "SHORTLISTED",
  "ACCEPTED",
  "REJECTED",
];
const isDecided = ({ status }: Applicant) =>
  status === "ACCEPTED" || status === "REJECTED";

const useApplicantFilter = () =>
  useUrlFilter<ApplicantFilter>(
    { status: "", page: 1, limit: 10 },
    { status: oneOf(order) },
  );

export function TrainingApplicants({ id }: { id: string }) {
  const courses = useManagedTraining();
  const course = courses.data?.find((c) => c.id === id);
  const { filter, change } = useApplicantFilter();
  return (
    <Applicants
      all={courses}
      item={course}
      name={course?.title ?? ""}
      intro={joined(
        " ",
        "People who applied, oldest first.",
        !!course?.places &&
          `${course.applicants.ACCEPTED} of ${course.places} places taken.`,
      )}
      back={{ href: "/admin/training", label: "All courses" }}
      yes={{
        label: "Accept",
        done: "Accepted",
        text: "Their dashboard will say that they have a place. You cannot change this later.",
      }}
      applicants={useTrainingApplicants(id, filter)}
      decide={useDecideTraining()}
      filter={filter}
      onChange={change}
    />
  );
}

export function ScholarshipApplicants({ id }: { id: string }) {
  const scholarships = useManagedScholarships();
  const scholarship = scholarships.data?.find((s) => s.id === id);
  const { filter, change } = useApplicantFilter();
  return (
    <Applicants
      all={scholarships}
      item={scholarship}
      name={scholarship?.name ?? ""}
      intro="People who applied, oldest first."
      back={{ href: "/admin/scholarships", label: "All scholarships" }}
      yes={{
        label: "Award",
        done: "Awarded",
        text: "Their dashboard will say that the scholarship is awarded. You cannot change this later.",
      }}
      applicants={useScholarshipApplicants(id, filter)}
      decide={useDecideScholarship()}
      filter={filter}
      onChange={change}
    />
  );
}

function Applicants({
  all,
  item,
  name,
  intro,
  back,
  yes,
  applicants,
  decide,
  filter,
  onChange,
}: {
  all: UseQueryResult;
  /** Undefined when the address is wrong. */
  item: Managed | undefined;
  name: string;
  intro: string;
  back: { href: string; label: string };
  yes: Yes;
  applicants: UseQueryResult<{ items: Applicant[]; meta: PageMeta }>;
  decide: Decide;
  filter: ApplicantFilter;
  onChange: (part: Partial<ApplicantFilter>) => void;
}) {
  // A copy, because the list may drop this person after a decision, for example under the tab "New".
  const [selected, setSelected] = useState<Applicant | null>(null);
  const statuses = statusesOf(yes);
  const backLink = (
    <ButtonLink href={back.href} variant="outline">
      {back.label}
    </ButtonLink>
  );
  return (
    <QueryState queries={[all]} skeleton={<TableSkeleton />}>
      {() => {
        if (!item)
          return (
            <>
              <PageHead title="Applicants" intro="People who applied.">
                {backLink}
              </PageHead>
              <Nothing>
                This page does not exist. Choose one from the list.
              </Nothing>
            </>
          );
        return (
          <>
            <PageHead title={name} intro={intro}>
              {backLink}
            </PageHead>
            <FilterTabs
              value={filter.status}
              onChange={(status) => onChange({ status })}
              tabs={[
                { value: "", label: "All", count: sum(item.applicants) },
                ...order.map((value) => ({
                  value,
                  label: statuses[value][0],
                  count: item.applicants[value],
                })),
              ]}
            />
            <RecordPages
              query={applicants}
              columns={["Name", "Phone", "Applied", "Status"]}
              empty={filter.status ? "Nobody here." : "Nobody has applied yet."}
              onPage={(page) => onChange({ page })}
              row={(a) => {
                const word = isDecided(a) ? "View" : "Review";
                return {
                  cells: [
                    a.user.fullName,
                    a.user.phone,
                    formatRecent(a.submittedAt),
                    <StateTag key="status" look={statuses[a.status]} />,
                  ],
                  actions: (
                    <Button
                      type="button"
                      variant="outline"
                      aria-label={`${word} ${a.user.fullName}`}
                      onClick={() => setSelected(a)}
                    >
                      {word}
                    </Button>
                  ),
                };
              }}
            />
            <Drawer
              open={!!selected}
              onClose={() => setSelected(null)}
              label={selected?.user.fullName ?? "Applicant"}
            >
              {selected && (
                <ApplicantPanel
                  applicant={selected}
                  name={name}
                  yes={yes}
                  decide={decide}
                  onDecided={(status) => setSelected({ ...selected, status })}
                  onClose={() => setSelected(null)}
                />
              )}
            </Drawer>
          </>
        );
      }}
    </QueryState>
  );
}

function ApplicantPanel({
  applicant: a,
  name,
  yes,
  decide,
  onDecided,
  onClose,
}: {
  applicant: Applicant;
  /** The course or the scholarship. */
  name: string;
  yes: Yes;
  decide: Decide;
  onDecided: (status: ApplicantStatus) => void;
  onClose: () => void;
}) {
  /** A final decision, which is asked about first. */
  const [final, setFinal] = useState<"ACCEPTED" | "REJECTED" | null>(null);
  const statuses = statusesOf(yes);
  const person = a.user.fullName;
  const accepts = final === "ACCEPTED";
  const answers: Choice<ApplicantStatus>[] = [
    { status: "ACCEPTED", label: yes.label },
    { status: "REJECTED", label: "Do not select" },
  ];
  const save = (status: ApplicantStatus) =>
    decide.mutate(
      { id: a.id, status },
      {
        onSuccess: () => {
          toast.success(`${person}: ${statuses[status][0].toLowerCase()}.`);
          setFinal(null);
          onDecided(status);
        },
      },
    );
  return (
    <>
      <PanelHead title={person} text={name} onClose={onClose} />
      <PanelBody>
        <Part>
          <StateTag look={statuses[a.status]} />
        </Part>
        <Part title="Why they applied">
          <p className="break-words whitespace-pre-line">
            {a.statement ?? "They did not write a reason."}
          </p>
        </Part>
        <Part title="Contact">
          <Facts
            rows={[
              [
                "Phone",
                <a
                  key="phone"
                  href={`tel:${a.user.phone}`}
                  className={textLink}
                >
                  {a.user.phone}
                </a>,
              ],
              [
                "Email",
                <a
                  key="email"
                  href={`mailto:${a.user.email}`}
                  className={textLink}
                >
                  {a.user.email}
                </a>,
              ],
              ["Applied", formatRecent(a.submittedAt)],
            ]}
          />
        </Part>
      </PanelBody>
      {!isDecided(a) && (
        <Decision
          // A new step starts with fresh buttons.
          key={a.status}
          choices={
            a.status === "SUBMITTED"
              ? [{ status: "SHORTLISTED", label: "Shortlist" }, ...answers]
              : answers
          }
          pending={decide.isPending ? decide.variables.status : undefined}
          onDecide={(status) =>
            status === "ACCEPTED" || status === "REJECTED"
              ? setFinal(status)
              : save(status)
          }
        />
      )}
      <ConfirmModal
        open={!!final}
        title={
          accepts ? `${yes.label}: ${person}?` : `Do not select ${person}?`
        }
        text={
          accepts
            ? yes.text
            : "Their dashboard will say that they were not selected. You cannot change this later."
        }
        confirmLabel={accepts ? yes.label : "Do not select"}
        danger={!accepts}
        pending={decide.isPending}
        onConfirm={() => final && save(final)}
        onClose={() => setFinal(null)}
      />
    </>
  );
}
