"use client";
import { useState } from "react";
import { PageHead } from "@/components/dashboard/parts";
import { Button } from "@/components/ui/button";
import { ListFilters } from "@/components/ui/list-filters";
import { RowMenu } from "@/components/ui/row-menu";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { usePeople } from "@/hooks/queries/use-directory";
import { useLocations } from "@/hooks/queries/use-locations";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { canRegister } from "@/lib/access";
import { formatDate, placeOf } from "@/lib/format";
import { memberLabels } from "@/lib/roles";
import type { PeopleFilter } from "@/interfaces/directory.interface";
import {
  AccountStatusModal,
  statusAction,
  type ChangingAccount,
} from "./account-status-modal";
import { RecordPages } from "./record-pages";
import { RegisterBusinessModal, type Owner } from "./register-business";
import { RegisterPersonModal } from "./register-person";
import { personRef, RecordPanel, type RecordRef } from "./review-panel";
import { choices, StateTag, SuspendedTag, verifications } from "./tags";

export function PeoplePage() {
  const roles = useCurrentUser().data?.roles ?? [];
  const [registering, setRegistering] = useState(false);
  return (
    <>
      <PageHead title="People" intro="Members and their details, newest first.">
        {canRegister(roles) && (
          <Button type="button" onClick={() => setRegistering(true)}>
            Register a person
          </Button>
        )}
      </PageHead>
      <PeopleList />
      <RegisterPersonModal
        open={registering}
        onClose={() => setRegistering(false)}
      />
    </>
  );
}

/** Search, filters and the table. Officers at a centre get only the people registered there. */
export function PeopleList() {
  const { filter, change, reset, version } = useUrlFilter<PeopleFilter>(
    {
      q: "",
      role: "",
      lga: "",
      verification: "",
      page: 1,
      limit: 10,
    },
    {
      role: oneOf(Object.keys(memberLabels)),
      verification: oneOf(Object.keys(verifications)),
    },
  );
  const [selected, setSelected] = useState<RecordRef | null>(null);
  const [changing, setChanging] = useState<ChangingAccount | null>(null);
  const [owner, setOwner] = useState<Owner | null>(null);
  const people = usePeople(filter);
  const locations = useLocations().data ?? [];
  const roles = useCurrentUser().data?.roles ?? [];
  return (
    <>
      <ListFilters
        key={version}
        onReset={reset}
        search={{
          label: "Name, phone or email",
          value: filter.q,
          onSearch: (q) => change({ q }),
        }}
        selects={[
          {
            label: "All roles",
            value: filter.role,
            options: Object.entries(memberLabels),
            onChange: (v) => change({ role: v as PeopleFilter["role"] }),
          },
          {
            label: "All areas",
            value: filter.lga,
            options: locations.map(({ name }) => [name, name]),
            onChange: (lga) => change({ lga }),
          },
          {
            label: "Any check",
            value: filter.verification,
            options: choices(verifications),
            onChange: (v) =>
              change({ verification: v as PeopleFilter["verification"] }),
          },
        ]}
      />
      <RecordPages
        query={people}
        columns={["Name", "Joined as", "Work", "Place", "Joined", "Check"]}
        empty="Nobody matches. Try fewer filters."
        onPage={(page) => change({ page })}
        row={(p) => {
          const open = () => setSelected(personRef(p));
          return {
            cells: [
              p.fullName,
              p.role && memberLabels[p.role],
              p.occupation,
              placeOf(p),
              formatDate(p.registeredAt),
              <span key="check" className="flex flex-wrap gap-1.5">
                <StateTag look={verifications[p.verification]} />
                {p.status === "SUSPENDED" && <SuspendedTag />}
              </span>,
            ],
            actions: (
              <RowMenu
                name={p.fullName}
                actions={[
                  { label: "View details", onClick: open },
                  ...(p.role === "ENTREPRENEUR" && canRegister(roles)
                    ? [
                        {
                          label: "Register a business",
                          onClick: () => setOwner(p),
                        },
                      ]
                    : []),
                  ...(roles.includes("ADMIN")
                    ? [
                        {
                          label: statusAction(p),
                          danger: p.status === "ACTIVE",
                          onClick: () => setChanging(p),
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
      <RegisterBusinessModal
        open={!!owner}
        owner={owner ?? undefined}
        onClose={() => setOwner(null)}
      />
      <AccountStatusModal
        account={changing}
        onClose={() => setChanging(null)}
      />
    </>
  );
}
