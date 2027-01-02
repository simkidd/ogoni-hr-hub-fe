"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { QueryState } from "@/components/ui/query-state";
import {
  useMyApplications,
  useOpenProgrammes,
} from "@/hooks/queries/use-funding";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import {
  documentTypes,
  formatNaira,
  fundingDeadline,
  fundingTypes,
} from "@/lib/format";
import type {
  FundingApplication,
  FundingProgramme,
} from "@/interfaces/funding.interface";
import { card, Nothing, PageHead, Tag } from "./parts";
import {
  applicationFor,
  ProgrammeAction,
  ProgrammeModal,
} from "./programme-modal";

type Kind = FundingProgramme["type"] | "";
const kinds: [value: Kind, label: string][] = [
  ["", "All"],
  ["GRANT", "Grants"],
  ["LOAN", "Loans"],
];

/** `children` go above the list. */
export function FundingList({
  base,
  children,
}: {
  base: string;
  children?: React.ReactNode;
}) {
  const programmes = useOpenProgrammes();
  const applications = useMyApplications();
  const {
    filter: { type },
    change,
  } = useUrlFilter<{ type: Kind }>(
    { type: "" },
    { type: oneOf(kinds.map(([value]) => value)) },
  );
  const [selected, setSelected] = useState<FundingProgramme | null>(null);
  const ofKind = (kind: Kind) =>
    programmes.data?.filter((p) => !kind || p.type === kind);
  return (
    <>
      <PageHead
        title="Funding"
        intro="Grants and loans that are taking applications now."
      />
      {children}
      <FilterTabs
        value={type}
        onChange={(type) => change({ type })}
        tabs={kinds.map(([value, label]) => ({
          value,
          label,
          count: ofKind(value)?.length,
        }))}
      />
      <QueryState queries={[programmes, applications]}>
        {() => {
          const shown = ofKind(type)!;
          return shown.length ? (
            <ul className="grid gap-4 xl:grid-cols-2">
              {shown.map((p) => (
                <Programme
                  key={p.id}
                  programme={p}
                  base={base}
                  application={applicationFor(p.id, applications.data)}
                  onView={() => setSelected(p)}
                />
              ))}
            </ul>
          ) : (
            <Nothing>Nothing is open here right now.</Nothing>
          );
        }}
      </QueryState>
      <ProgrammeModal
        programme={selected}
        base={base}
        onClose={() => setSelected(null)}
      />
    </>
  );
}

function Programme({
  programme: p,
  application,
  base,
  onView,
}: {
  programme: FundingProgramme;
  application?: FundingApplication;
  base: string;
  onView: () => void;
}) {
  const status = application?.status;
  const deadline = fundingDeadline(p);
  return (
    <li className={`${card} flex flex-col p-5`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-semibold tracking-[-0.01em]">
            {p.name}
          </h2>
          <p className="text-sm text-muted">{p.sponsor}</p>
        </div>
        {status ? (
          <Tag tone={status === "DRAFT" ? "now" : "good"}>
            {status === "DRAFT" ? "Draft" : "Applied"}
          </Tag>
        ) : (
          <Tag>{fundingTypes[p.type]}</Tag>
        )}
      </div>
      <p className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-forest">
        Up to {formatNaira(p.maxAmount)}
      </p>
      <p className="mt-1 text-sm">
        {deadline[0].toUpperCase() + deadline.slice(1)}
      </p>
      <p className="mt-3 text-[15px] text-muted">{p.supports}</p>
      <p className="mt-3 text-sm">
        <span className="font-semibold">For:</span> {p.eligibility}
      </p>
      {p.requiredDocuments.length > 0 && (
        <p className="mt-3 text-sm">
          <span className="font-semibold">Prepare:</span>{" "}
          {p.requiredDocuments.map((d) => documentTypes[d]).join(", ")}
        </p>
      )}
      <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
        <ProgrammeAction programme={p} base={base} />
        <Button
          type="button"
          variant="outline"
          aria-label={`View programme: ${p.name}`}
          onClick={onView}
        >
          View programme
        </Button>
      </div>
    </li>
  );
}
