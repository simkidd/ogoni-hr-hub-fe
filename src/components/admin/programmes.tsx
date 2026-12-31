"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Nothing, PageHead } from "@/components/dashboard/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Drawer } from "@/components/ui/drawer";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { RowMenu } from "@/components/ui/row-menu";
import { TableSkeleton } from "@/components/ui/skeleton";
import { useSaveProgramme } from "@/hooks/mutations/use-save-programme";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { useManagedProgrammes } from "@/hooks/queries/use-funding";
import {
  countOf,
  documentTypes,
  formatDate,
  formatNaira,
  fundingTypes,
} from "@/lib/format";
import type { ManagedProgramme } from "@/interfaces/funding.interface";
import { ProgrammeForm } from "./programme-form";
import {
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { choices, programmeStates, StateTag } from "./tags";

type State = ManagedProgramme["status"];
type Open = { programme: ManagedProgramme | null; edit: boolean };

/** An open programme is closed once its last day has passed. */
const stateOf = ({ status, closesAt }: ManagedProgramme): State =>
  status === "OPEN" && closesAt && new Date(closesAt) < new Date()
    ? "CLOSED"
    : status;

const applicationsOf = (id: string) => `/admin/applications?programmeId=${id}`;
const closing = ({ closesAt }: ManagedProgramme) =>
  closesAt ? formatDate(closesAt) : "Open all year";

const changes: Partial<Record<State, [label: string, text: string]>> = {
  OPEN: ["Open", "Everyone sees it and entrepreneurs can apply."],
  PAUSED: ["Pause", "It stays on the funding page, but nobody can apply."],
  CLOSED: [
    "Close",
    "Nobody can apply any more. You can still decide on the applications you have.",
  ],
};

export function Programmes() {
  const admin = !!useCurrentUser().data?.roles.includes("ADMIN");
  const programmes = useManagedProgrammes();
  const {
    filter: { state },
    change: show,
  } = useUrlFilter<{ state: State | "" }>(
    { state: "" },
    { state: oneOf(Object.keys(programmeStates)) },
  );
  const [open, setOpen] = useState<Open | null>(null);
  const [change, setChange] = useState<{
    programme: ManagedProgramme;
    to: State;
  } | null>(null);
  const all = programmes.data ?? [];
  const count = (s: State) => all.filter((p) => stateOf(p) === s).length;
  const close = () => setOpen(null);
  return (
    <>
      <PageHead
        title="Grants"
        intro="Grants and loans that entrepreneurs can apply for."
      >
        {admin && (
          <Button
            type="button"
            onClick={() => setOpen({ programme: null, edit: true })}
          >
            Add a programme
          </Button>
        )}
      </PageHead>
      <FilterTabs
        value={state}
        onChange={(state) => show({ state })}
        tabs={[
          { value: "", label: "All", count: programmes.data?.length },
          ...choices(programmeStates).map(([value, label]) => ({
            value: value as State,
            label,
            count: programmes.data && count(value as State),
          })),
        ]}
      />
      <QueryState queries={[programmes]} skeleton={<TableSkeleton rows={5} />}>
        {() => {
          const shown = all.filter((p) => !state || stateOf(p) === state);
          return shown.length ? (
            <RecordTable
              columns={[
                "Programme",
                "Type",
                "Up to",
                "Last day",
                "Applications",
                "Status",
              ]}
              rows={shown.map((p) => {
                const view = () => setOpen({ programme: p, edit: false });
                return {
                  id: p.id,
                  cells: [
                    p.name,
                    fundingTypes[p.type],
                    formatNaira(p.maxAmount),
                    closing(p),
                    <>
                      <span className="max-sm:hidden">{p.applications}</span>
                      <span className="sm:hidden">
                        {countOf(p.applications, "application")}
                      </span>
                    </>,
                    <StateTag key="state" look={programmeStates[stateOf(p)]} />,
                  ],
                  actions: (
                    <RowMenu
                      name={p.name}
                      actions={[
                        { label: "View details", onClick: view },
                        {
                          label: "See applications",
                          href: applicationsOf(p.id),
                        },
                        ...(admin
                          ? [
                              {
                                label: "Edit",
                                onClick: () =>
                                  setOpen({ programme: p, edit: true }),
                              },
                              ...statusChoices(p).map((to) => ({
                                label: `${changes[to]![0]} programme`,
                                danger: to === "CLOSED",
                                onClick: () => setChange({ programme: p, to }),
                              })),
                            ]
                          : []),
                      ]}
                    />
                  ),
                };
              })}
            />
          ) : (
            <Nothing>No programmes here.</Nothing>
          );
        }}
      </QueryState>
      <Drawer
        open={!!open}
        onClose={close}
        label={open?.programme?.name ?? "New programme"}
      >
        {open?.edit ? (
          <ProgrammeForm programme={open.programme} onClose={close} />
        ) : (
          open?.programme && (
            <Details
              programme={open.programme}
              onEdit={
                admin ? () => setOpen({ ...open, edit: true }) : undefined
              }
              onClose={close}
            />
          )
        )}
      </Drawer>
      <StatusModal change={change} onClose={() => setChange(null)} />
    </>
  );
}

/** Once the last day has passed, only a new date opens a programme again. */
const statusChoices = (p: ManagedProgramme): State[] =>
  stateOf(p) !== p.status
    ? []
    : (
        {
          OPEN: ["PAUSED", "CLOSED"],
          PAUSED: ["OPEN", "CLOSED"],
          CLOSED: ["OPEN"],
          DRAFT: ["OPEN"],
        } satisfies Record<State, State[]>
      )[p.status];

function StatusModal({
  change,
  onClose,
}: {
  change: { programme: ManagedProgramme; to: State } | null;
  onClose: () => void;
}) {
  const save = useSaveProgramme();
  const [label, text] = (change && changes[change.to]) ?? ["", ""];
  return (
    <ConfirmModal
      open={!!change}
      title={change ? `${label} ${change.programme.name}?` : ""}
      text={text}
      confirmLabel={label}
      danger={change?.to === "CLOSED"}
      pending={save.isPending}
      onConfirm={() => {
        if (!change) return;
        const { applications: _, ...programme } = change.programme;
        save.mutate(
          { ...programme, status: change.to },
          {
            onSuccess: () => {
              toast.success(
                `${programme.name} is now ${programmeStates[change.to][0].toLowerCase()}.`,
              );
              onClose();
            },
          },
        );
      }}
      onClose={onClose}
    />
  );
}

function Details({
  programme: p,
  onEdit,
  onClose,
}: {
  programme: ManagedProgramme;
  onEdit?: () => void;
  onClose: () => void;
}) {
  return (
    <>
      <PanelHead title={p.name} text={p.sponsor} onClose={onClose} />
      <PanelBody>
        <Part>
          <StateTag look={programmeStates[stateOf(p)]} />
        </Part>
        <Part>
          <Facts
            rows={[
              ["Type", fundingTypes[p.type]],
              ["Up to", formatNaira(p.maxAmount)],
              ["Last day", closing(p)],
              ["Applications", String(p.applications)],
            ]}
          />
        </Part>
        <Part title="What it supports">
          <p className="whitespace-pre-line">{p.supports}</p>
        </Part>
        <Part title="Who can apply">
          <p className="whitespace-pre-line">{p.eligibility}</p>
        </Part>
        <Part title="Documents to send">
          <p>
            {p.requiredDocuments.map((d) => documentTypes[d]).join(", ") ||
              "None."}
          </p>
        </Part>
      </PanelBody>
      <div className="flex gap-2.5 border-t border-rule px-5 py-4 sm:px-6">
        <ButtonLink
          href={applicationsOf(p.id)}
          variant={onEdit ? "outline" : "primary"}
          className="flex-1 !px-4"
        >
          See applications
        </ButtonLink>
        {onEdit && (
          <Button type="button" className="flex-1" onClick={onEdit}>
            Edit
          </Button>
        )}
      </div>
    </>
  );
}
