"use client";
import type { UseQueryResult } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Nothing, PageHead } from "@/components/dashboard/parts";
import {
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { sum } from "@/components/layout/staff-menu";
import { Button, ButtonLink } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Drawer } from "@/components/ui/drawer";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable } from "@/components/ui/record-table";
import { RowMenu } from "@/components/ui/row-menu";
import { TableSkeleton } from "@/components/ui/skeleton";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { countOf, formatDate } from "@/lib/format";
import type { Managed } from "@/interfaces/opportunity.interface";
import { stateOf, statusChoices, type State } from "./opportunity-state";
import { choices, programmeStates, StateTag } from "./tags";

const undecided = ({ applicants: a }: Managed) => a.SUBMITTED + a.SHORTLISTED;
const lastDay = ({ closesAt }: Managed) =>
  closesAt ? formatDate(closesAt) : "No last day";

/** Phones show no column headings, so there the date says what it is. */
export const LabelledDate = ({
  label,
  date,
  none,
}: {
  label: string;
  date: string | null;
  /** Shown without a date. */
  none: string;
}) =>
  date ? (
    <>
      <span className="sm:hidden">{label} </span>
      {formatDate(date)}
    </>
  ) : (
    none
  );

const changes: Record<
  Exclude<State, "DRAFT">,
  [label: string, text: string]
> = {
  OPEN: ["Open", "Members see it and can apply."],
  PAUSED: [
    "Pause",
    "Members no longer see it and nobody can apply. You can open it again at any time.",
  ],
  CLOSED: [
    "Close",
    "Nobody can apply any more. You can still decide on the people who applied.",
  ],
};
type Change = keyof typeof changes;

/** The courses or the scholarships that members can apply for. Admins add and change them here. */
export function Opportunities<Item extends Managed>({
  title,
  intro,
  kind,
  path,
  query,
  nameOf,
  from,
  extra,
  facts,
  texts,
  form,
  saving,
  onStatus,
}: {
  title: string;
  intro: string;
  /** What one of them is called, for example "course". */
  kind: string;
  /** The address of this page. The applicants of each one are under it. */
  path: string;
  query: UseQueryResult<Item[]>;
  nameOf: (item: Item) => string;
  /** Who offers it. */
  from: { label: string; of: (item: Item) => string };
  /** One more column. */
  extra: { label: string; of: (item: Item) => React.ReactNode };
  facts: (item: Item) => [label: string, value: React.ReactNode][];
  texts: (item: Item) => [title: string, text: string][];
  /** Without an item it adds a new one. */
  form: (item: Item | null, onClose: () => void) => React.ReactNode;
  saving: boolean;
  onStatus: (item: Item, status: State, onSaved: () => void) => void;
}) {
  const {
    filter: { state },
    change: show,
  } = useUrlFilter<{ state: State | "" }>(
    { state: "" },
    { state: oneOf(Object.keys(programmeStates)) },
  );
  const [open, setOpen] = useState<{ item: Item | null; edit: boolean } | null>(
    null,
  );
  const [change, setChange] = useState<{ item: Item; to: Change } | null>(null);
  const close = () => setOpen(null);
  const all = query.data ?? [];
  const applicantsOf = ({ id }: Item) => `${path}/${id}`;
  const shown = open?.item;
  const [label, text] = change ? changes[change.to] : ["", ""];
  return (
    <>
      <PageHead title={title} intro={intro}>
        <Button
          type="button"
          onClick={() => setOpen({ item: null, edit: true })}
        >
          Add a {kind}
        </Button>
      </PageHead>
      <FilterTabs
        value={state}
        onChange={(state) => show({ state })}
        tabs={[
          { value: "", label: "All", count: query.data?.length },
          ...choices(programmeStates).map(([value, label]) => ({
            value: value as State,
            label,
            count: query.data && all.filter((i) => stateOf(i) === value).length,
          })),
        ]}
      />
      <QueryState queries={[query]} skeleton={<TableSkeleton rows={5} />}>
        {() => {
          const items = all.filter((i) => !state || stateOf(i) === state);
          return items.length ? (
            <RecordTable
              columns={[
                "Name",
                from.label,
                extra.label,
                "Last day",
                "Applicants",
                "Status",
              ]}
              rows={items.map((item) => ({
                id: item.id,
                cells: [
                  nameOf(item),
                  from.of(item),
                  extra.of(item),
                  <LabelledDate
                    key="last"
                    label="Last day"
                    date={item.closesAt}
                    none="No last day"
                  />,
                  <>
                    <span className="max-sm:hidden">
                      {sum(item.applicants)}
                    </span>
                    <span className="sm:hidden">
                      {countOf(sum(item.applicants), "applicant")}
                    </span>
                    {undecided(item) > 0 && (
                      <span className="text-sm whitespace-nowrap text-muted">
                        {" "}
                        ({undecided(item)} to decide)
                      </span>
                    )}
                  </>,
                  <StateTag
                    key="state"
                    look={programmeStates[stateOf(item)]}
                  />,
                ],
                actions: (
                  <RowMenu
                    name={nameOf(item)}
                    actions={[
                      {
                        label: "View details",
                        onClick: () => setOpen({ item, edit: false }),
                      },
                      { label: "See applicants", href: applicantsOf(item) },
                      {
                        label: "Edit",
                        onClick: () => setOpen({ item, edit: true }),
                      },
                      ...statusChoices(item)
                        .filter((to) => to !== "DRAFT")
                        .map((to) => ({
                          label: `${changes[to][0]} ${kind}`,
                          danger: to === "CLOSED",
                          onClick: () => setChange({ item, to }),
                        })),
                    ]}
                  />
                ),
              }))}
            />
          ) : (
            <Nothing>No {kind}s here.</Nothing>
          );
        }}
      </QueryState>
      <Drawer
        open={!!open}
        onClose={close}
        label={shown ? nameOf(shown) : `New ${kind}`}
      >
        {open?.edit
          ? form(open.item, close)
          : shown && (
              <>
                <PanelHead
                  title={nameOf(shown)}
                  text={from.of(shown)}
                  onClose={close}
                />
                <PanelBody>
                  <Part>
                    <StateTag look={programmeStates[stateOf(shown)]} />
                  </Part>
                  <Part>
                    <Facts
                      rows={[
                        ...facts(shown),
                        ["Last day", lastDay(shown)],
                        ["Applicants", String(sum(shown.applicants))],
                      ]}
                    />
                  </Part>
                  {texts(shown).map(([heading, body]) => (
                    <Part key={heading} title={heading}>
                      <p className="whitespace-pre-line">{body}</p>
                    </Part>
                  ))}
                </PanelBody>
                <div className="flex gap-2.5 border-t border-rule px-5 py-4 sm:px-6">
                  <ButtonLink
                    href={applicantsOf(shown)}
                    variant="outline"
                    className="flex-1 !px-4"
                  >
                    See applicants
                  </ButtonLink>
                  <Button
                    type="button"
                    className="flex-1"
                    onClick={() => setOpen({ item: shown, edit: true })}
                  >
                    Edit
                  </Button>
                </div>
              </>
            )}
      </Drawer>
      <ConfirmModal
        open={!!change}
        title={change ? `${label} ${nameOf(change.item)}?` : ""}
        text={text}
        confirmLabel={label}
        danger={change?.to === "CLOSED"}
        pending={saving}
        onConfirm={() =>
          change &&
          onStatus(change.item, change.to, () => {
            toast.success(
              `${nameOf(change.item)} is now ${programmeStates[change.to][0].toLowerCase()}.`,
            );
            setChange(null);
          })
        }
        onClose={() => setChange(null)}
      />
    </>
  );
}
