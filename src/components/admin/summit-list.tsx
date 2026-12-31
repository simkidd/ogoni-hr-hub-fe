"use client";
import { useState } from "react";
import { toast } from "sonner";
import { PageHead } from "@/components/dashboard/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Drawer } from "@/components/ui/drawer";
import { Select } from "@/components/ui/field";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { ListFilters } from "@/components/ui/list-filters";
import { MODAL_TOASTER } from "@/components/ui/toaster";
import { RowMenu } from "@/components/ui/row-menu";
import {
  useClassifyRecord,
  useResolveDuplicate,
} from "@/hooks/mutations/use-summit-actions";
import { useLocations } from "@/hooks/queries/use-locations";
import { useSummitRecords, useSummitSummary } from "@/hooks/queries/use-summit";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { formatDate, joined, placeOf } from "@/lib/format";
import { summitCategories } from "@/lib/summit";
import type {
  SummitCategory,
  SummitFilter,
  SummitRecord,
  SummitStatus,
} from "@/interfaces/summit.interface";
import { RecordPages } from "./record-pages";
import {
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { choices, StateTag, summitStates } from "./tags";

type Decision = { record: SummitRecord; action: "MERGE" | "KEEP_BOTH" };

export function SummitList() {
  const { filter, change, reset, version } = useUrlFilter<SummitFilter>(
    {
      q: "",
      status: "",
      category: "",
      lga: "",
      page: 1,
      limit: 10,
    },
    {
      status: oneOf(Object.keys(summitStates)),
      category: oneOf(Object.keys(summitCategories)),
    },
    ["status"],
  );
  const [selected, setSelected] = useState<SummitRecord | null>(null);
  const [decision, setDecision] = useState<Decision | null>(null);
  const records = useSummitRecords(filter);
  const summary = useSummitSummary().data;
  const locations = useLocations().data ?? [];
  return (
    <>
      <PageHead
        title="Summit list"
        intro="People who signed up at the summit, from the files you import."
      >
        <ButtonLink href="/admin/summit/import">Import a file</ButtonLink>
      </PageHead>
      <FilterTabs
        value={filter.status}
        onChange={(status) => change({ status })}
        tabs={[
          { value: "", label: "All", count: summary?.total },
          ...choices(summitStates).map(([value, label]) => ({
            value: value as SummitStatus,
            label,
            count: summary && (summary.byStatus[value as SummitStatus] ?? 0),
          })),
        ]}
      />
      <ListFilters
        key={version}
        onReset={reset}
        search={{
          label: "Name or phone",
          value: filter.q,
          onSearch: (q) => change({ q }),
        }}
        selects={[
          {
            label: "All groups",
            value: filter.category,
            options: Object.entries(summitCategories),
            onChange: (v) => change({ category: v as SummitCategory | "" }),
          },
          {
            label: "All areas",
            value: filter.lga,
            options: locations.map(({ name }) => [name, name]),
            onChange: (lga) => change({ lga }),
          },
        ]}
      />
      <RecordPages
        query={records}
        columns={["Name", "Phone", "Group", "Work", "Place", "Status"]}
        empty="Nobody here."
        onPage={(page) => change({ page })}
        row={(r) => {
          const open = () => setSelected(r);
          return {
            cells: [
              r.fullName,
              r.phone,
              summitCategories[r.category],
              r.occupation,
              placeOf(r),
              <StateTag key="state" look={summitStates[r.status]} />,
            ],
            actions: (
              <RowMenu
                name={r.fullName}
                actions={[
                  { label: "View details", onClick: open },
                  ...(r.status === "POSSIBLE_DUPLICATE"
                    ? [
                        {
                          label: "Merge",
                          onClick: () =>
                            setDecision({ record: r, action: "MERGE" }),
                        },
                        {
                          label: "Keep both",
                          onClick: () =>
                            setDecision({ record: r, action: "KEEP_BOTH" }),
                        },
                      ]
                    : []),
                ]}
              />
            ),
          };
        }}
      />
      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        label={selected?.fullName ?? "Summit record"}
      >
        {selected && (
          <RecordDetails
            key={selected.id}
            record={selected}
            onDecide={(action) => setDecision({ record: selected, action })}
            onClose={() => setSelected(null)}
          />
        )}
      </Drawer>
      <DecisionModal
        decision={decision}
        onDone={() => setSelected(null)}
        onClose={() => setDecision(null)}
      />
    </>
  );
}

function DecisionModal({
  decision,
  onDone,
  onClose,
}: {
  decision: Decision | null;
  onDone: () => void;
  onClose: () => void;
}) {
  const resolve = useResolveDuplicate();
  const merge = decision?.action === "MERGE";
  const name = decision?.record.fullName;
  return (
    <ConfirmModal
      open={!!decision}
      title={merge ? `Merge ${name}?` : `Keep both records of ${name}?`}
      text={
        merge
          ? "This row is marked as a repeat, and the earlier record stays as it is. You cannot undo this."
          : "They are different people. This row goes back on the list as new."
      }
      confirmLabel={merge ? "Merge" : "Keep both"}
      pending={resolve.isPending}
      onConfirm={() =>
        decision &&
        resolve.mutate(
          { id: decision.record.id, action: decision.action },
          {
            onSuccess: () => {
              toast.success(merge ? `${name} is merged.` : "Both are kept.");
              onClose();
              onDone();
            },
          },
        )
      }
      onClose={onClose}
    />
  );
}

function RecordDetails({
  record: r,
  onDecide,
  onClose,
}: {
  record: SummitRecord;
  onDecide: (action: Decision["action"]) => void;
  onClose: () => void;
}) {
  const classify = useClassifyRecord();
  const other = r.matchedPerson ?? r.duplicateOf;
  const duplicate = r.status === "POSSIBLE_DUPLICATE";
  return (
    <>
      <PanelHead
        title={r.fullName}
        text={joined(", ", r.occupation, placeOf(r))}
        onClose={onClose}
      />
      <PanelBody>
        <Part>
          <StateTag look={summitStates[r.status]} />
        </Part>
        <Part title="On the list">
          <Facts
            rows={[
              ["Name", r.fullName],
              ["Phone", r.phone ?? "Missing"],
              ["Email", r.email],
              ["Work", r.occupation],
              ["Place", placeOf(r) || "Missing"],
              ["Imported", formatDate(r.createdAt)],
            ]}
          />
        </Part>
        {other && (
          <Part
            title={
              r.matchedPerson
                ? "Has the same phone as this account"
                : "Has the same phone as this earlier row"
            }
          >
            <Facts
              rows={[
                ["Name", other.fullName],
                ["Phone", other.phone],
                ["Work", "occupation" in other && other.occupation],
                ["Place", r.matchedPerson && placeOf(r.matchedPerson)],
              ]}
            />
          </Part>
        )}
        <Part>
          <Select
            label="Group"
            defaultValue={r.category}
            disabled={classify.isPending}
            onChange={(e) =>
              classify.mutate(
                { id: r.id, category: e.target.value as SummitCategory },
                {
                  onSuccess: () =>
                    toast.success("Group saved.", {
                      toasterId: MODAL_TOASTER,
                    }),
                },
              )
            }
          >
            {Object.entries(summitCategories).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </Part>
      </PanelBody>
      {duplicate && (
        <div className="flex gap-2.5 border-t border-rule px-5 py-4 sm:px-6">
          <Button
            type="button"
            className="flex-1"
            onClick={() => onDecide("MERGE")}
          >
            Merge
          </Button>
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={() => onDecide("KEEP_BOTH")}
          >
            Keep both
          </Button>
        </div>
      )}
    </>
  );
}
