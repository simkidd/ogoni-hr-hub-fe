"use client";
import { ButtonLink } from "@/components/ui/button";
import { FormModal } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import { DetailsSkeleton } from "@/components/ui/skeleton";
import { useMyApplications, useProgramme } from "@/hooks/queries/use-funding";
import {
  documentHints,
  documentTypes,
  formatDate,
  formatNaira,
  fundingTypes,
} from "@/lib/format";
import type {
  FundingApplication,
  FundingProgramme,
} from "@/interfaces/funding.interface";
import { Facts, PanelBody, Part } from "./record-parts";

/** One funding programme. With `base`, the dashboard it is opened from, it also has the button to apply. */
export function ProgrammeModal({
  programme,
  base,
  onClose,
}: {
  programme: Pick<FundingProgramme, "id" | "name" | "sponsor"> | null;
  base?: string;
  onClose: () => void;
}) {
  const details = useProgramme(programme?.id);
  const p = details.data;
  return (
    <FormModal
      open={!!programme}
      onClose={onClose}
      title={programme?.name ?? "Programme"}
      text={programme?.sponsor ?? ""}
    >
      <PanelBody>
        <QueryState
          queries={[details]}
          skeleton={
            <div className="py-5">
              <DetailsSkeleton />
            </div>
          }
        >
          {() => <Details programme={p!} />}
        </QueryState>
      </PanelBody>
      {base && p && (
        <div className="flex justify-end border-t border-rule px-5 py-4 sm:px-6">
          {p.status === "OPEN" ? (
            <ProgrammeAction programme={p} base={base} />
          ) : (
            <p className="text-muted">
              This programme is not taking applications right now.
            </p>
          )}
        </div>
      )}
    </FormModal>
  );
}

const Details = ({ programme: p }: { programme: FundingProgramme }) => (
  <div className="divide-y divide-line">
    <Part>
      <Facts
        rows={[
          ["Amount", `Up to ${formatNaira(p.maxAmount)}`],
          ["Type", fundingTypes[p.type]],
          ["Deadline", p.closesAt ? formatDate(p.closesAt) : "Open all year"],
        ]}
      />
    </Part>
    <Part title="What it supports">
      <p className="whitespace-pre-line">{p.supports}</p>
    </Part>
    <Part title="Who can apply">
      <p className="whitespace-pre-line">{p.eligibility}</p>
    </Part>
    {p.requiredDocuments.length > 0 && (
      <Part title="What to prepare">
        <ul className="grid gap-2.5">
          {p.requiredDocuments.map((type) => (
            <li key={type}>
              <span className="font-medium">{documentTypes[type]}</span>
              <span className="block text-sm text-muted">
                {documentHints[type]}
              </span>
            </li>
          ))}
        </ul>
      </Part>
    )}
  </div>
);

/** The application this person has for a programme. One that was not approved does not count. */
export const applicationFor = (
  id: string,
  applications: FundingApplication[] | undefined,
) =>
  applications?.find((a) => a.programme.id === id && a.status !== "REJECTED");

/** Starts an application, or goes to the one this person already has. */
export function ProgrammeAction({
  programme: { id, name },
  base,
}: {
  programme: Pick<FundingProgramme, "id" | "name">;
  base: string;
}) {
  const applications = useMyApplications();
  if (!applications.data) return null; // not known yet whether they applied
  const application = applicationFor(id, applications.data);
  if (!application)
    return (
      <ButtonLink
        href={`/applications/new?programme=${id}`}
        aria-label={`Apply: ${name}`}
      >
        Apply
      </ButtonLink>
    );
  return application.status === "DRAFT" ? (
    <ButtonLink
      href={`/applications/${application.id}`}
      aria-label={`Finish draft: ${name}`}
    >
      Finish draft
    </ButtonLink>
  ) : (
    <ButtonLink
      href={`${base}/applications`}
      variant="outline"
      aria-label={`Track application: ${name}`}
    >
      Track application
    </ButtonLink>
  );
}
