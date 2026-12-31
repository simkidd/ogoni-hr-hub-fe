"use client";
import { useState } from "react";
import { PageHead } from "@/components/dashboard/parts";
import { ListFilters } from "@/components/ui/list-filters";
import { RowMenu } from "@/components/ui/row-menu";
import { useEmployers } from "@/hooks/queries/use-directory";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { countOf, joined } from "@/lib/format";
import type { EmployerFilter } from "@/interfaces/directory.interface";
import { RecordPages } from "./record-pages";
import { RecordPanel, type RecordRef } from "./review-panel";
import { choices, StateTag, verifications } from "./tags";

export function EmployersList() {
  const { filter, change, reset, version } = useUrlFilter<EmployerFilter>(
    {
      q: "",
      verification: "",
      page: 1,
      limit: 24,
    },
    { verification: oneOf(Object.keys(verifications)) },
  );
  const [selected, setSelected] = useState<RecordRef | null>(null);
  const employers = useEmployers(filter);
  return (
    <>
      <PageHead
        title="Employers"
        intro="Organisations that post jobs. They add themselves when they join."
      />
      <ListFilters
        key={version}
        onReset={reset}
        search={{
          label: "Name or industry",
          value: filter.q,
          onSearch: (q) => change({ q }),
        }}
        selects={[
          {
            label: "Any check",
            value: filter.verification,
            options: choices(verifications),
            onChange: (v) =>
              change({ verification: v as EmployerFilter["verification"] }),
          },
        ]}
      />
      <RecordPages
        query={employers}
        columns={[
          "Employer",
          "Industry",
          "Place",
          "Contact",
          "Open jobs",
          "Check",
        ]}
        empty="No employer matches. Try fewer filters."
        onPage={(page) => change({ page })}
        row={(e) => {
          const open = () =>
            setSelected({
              type: "employer",
              id: e.id,
              name: e.name,
              text: joined(", ", e.industry, e.location),
            });
          const { contact } = e;
          return {
            cells: [
              e.name,
              e.industry,
              e.location,
              contact?.fullName,
              <>
                <span className="max-sm:hidden">{e.openJobs}</span>
                <span className="sm:hidden">
                  {countOf(e.openJobs, "open job")}
                </span>
              </>,
              <StateTag key="check" look={verifications[e.verification]} />,
            ],
            actions: (
              <RowMenu
                name={e.name}
                actions={[
                  { label: "View details", onClick: open },
                  ...(contact
                    ? [
                        {
                          label: "View contact person",
                          onClick: () =>
                            setSelected({
                              type: "person",
                              id: contact.id,
                              name: contact.fullName,
                              text: `Contact person at ${e.name}`,
                            }),
                        },
                      ]
                    : []),
                ]}
              />
            ),
          };
        }}
      />
      <RecordPanel record={selected} onClose={() => setSelected(null)} />
    </>
  );
}
