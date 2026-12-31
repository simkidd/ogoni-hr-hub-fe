"use client";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import {
  useMyApplications,
  useOpenProgrammes,
} from "@/hooks/queries/use-funding";
import {
  documentTypes,
  formatNaira,
  fundingDeadline,
  fundingTypes,
} from "@/lib/format";
import type { FundingProgramme } from "@/interfaces/funding.interface";
import { card, Nothing, PageHead, Tag } from "./parts";

const kinds: [value: FundingProgramme["type"] | "ALL", label: string][] = [
  ["ALL", "All"],
  ["GRANT", "Grants"],
  ["LOAN", "Loans"],
];

export function FundingList() {
  const programmes = useOpenProgrammes();
  const applications = useMyApplications();
  const [kind, setKind] = useState(kinds[0][0]);
  return (
    <>
      <PageHead
        title="Funding"
        intro="Grants and loans that are taking applications now."
      />
      <QueryState queries={[programmes, applications]}>
        {() => {
          const shown = programmes.data!.filter(
            (p) => kind === "ALL" || p.type === kind,
          );
          return (
            <>
              <div role="group" aria-label="Type" className="flex gap-2">
                {kinds.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={kind === value}
                    onClick={() => setKind(value)}
                    className="min-h-10 rounded border border-rule bg-white px-4 text-sm font-medium hover:border-forest aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-white"
                  >
                    {label}
                  </button>
                ))}
              </div>
              {shown.length ? (
                <ul className="grid gap-4 xl:grid-cols-2">
                  {shown.map((p) => (
                    <Programme
                      key={p.id}
                      programme={p}
                      status={
                        applications.data!.find(
                          (a) =>
                            a.programme.id === p.id && a.status !== "REJECTED",
                        )?.status
                      }
                    />
                  ))}
                </ul>
              ) : (
                <Nothing>Nothing is open here right now.</Nothing>
              )}
            </>
          );
        }}
      </QueryState>
    </>
  );
}

function Programme({
  programme: p,
  status,
}: {
  programme: FundingProgramme;
  status?: string;
}) {
  const deadline = fundingDeadline(p);
  return (
    <li className={`${card} flex flex-col p-5 sm:p-6`}>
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
      {p.requiredDocuments.length > 0 && (
        <p className="mt-3 text-sm">
          <span className="font-semibold">Prepare:</span>{" "}
          {p.requiredDocuments.map((d) => documentTypes[d]).join(", ")}
        </p>
      )}
      <div className="mt-auto pt-5">
        {status ? (
          <ButtonLink
            href={
              status === "DRAFT"
                ? "/applications/new/applicant"
                : "/dashboard/entrepreneur/applications"
            }
            variant={status === "DRAFT" ? "primary" : "outline"}
            aria-label={`${status === "DRAFT" ? "Finish draft" : "Track application"}: ${p.name}`}
          >
            {status === "DRAFT" ? "Finish draft" : "Track application"}
          </ButtonLink>
        ) : (
          <ButtonLink
            href={`/funding/${p.id}`}
            variant="outline"
            aria-label={`View programme: ${p.name}`}
          >
            View programme
          </ButtonLink>
        )}
      </div>
    </li>
  );
}
