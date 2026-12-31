"use client";
import { useState } from "react";
import { PageHead } from "@/components/dashboard/parts";
import { Button } from "@/components/ui/button";
import { ListFilters } from "@/components/ui/list-filters";
import { RowMenu } from "@/components/ui/row-menu";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useManagedBusinesses } from "@/hooks/queries/use-directory";
import { useLocations } from "@/hooks/queries/use-locations";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import { canRegister } from "@/lib/access";
import { formatDate, joined, placeOf } from "@/lib/format";
import type { BusinessFilter } from "@/interfaces/directory.interface";
import { RecordPages } from "./record-pages";
import { RegisterBusinessModal } from "./register-business";
import { RecordPanel, type RecordRef } from "./review-panel";
import { choices, StateTag, verifications } from "./tags";

export function BusinessesList() {
  const { filter, change, reset, version } = useUrlFilter<BusinessFilter>(
    {
      q: "",
      lga: "",
      verification: "",
      page: 1,
      limit: 10,
    },
    { verification: oneOf(Object.keys(verifications)) },
  );
  const [selected, setSelected] = useState<RecordRef | null>(null);
  const [registering, setRegistering] = useState(false);
  const businesses = useManagedBusinesses(filter);
  const locations = useLocations().data ?? [];
  const roles = useCurrentUser().data?.roles ?? [];
  return (
    <>
      <PageHead
        title="Businesses"
        intro="Businesses and their owners, newest first."
      >
        {canRegister(roles) && (
          <Button type="button" onClick={() => setRegistering(true)}>
            Register a business
          </Button>
        )}
      </PageHead>
      <ListFilters
        key={version}
        onReset={reset}
        search={{
          label: "Name, category or product",
          value: filter.q,
          onSearch: (q) => change({ q }),
        }}
        selects={[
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
              change({ verification: v as BusinessFilter["verification"] }),
          },
        ]}
      />
      <RecordPages
        query={businesses}
        columns={["Business", "Owner", "Category", "Place", "Added", "Check"]}
        empty="No business matches. Try fewer filters."
        onPage={(page) => change({ page })}
        row={(b) => {
          const open = () =>
            setSelected({
              type: "business",
              id: b.id,
              name: b.name,
              text: joined(", ", b.category, placeOf(b)),
            });
          return {
            cells: [
              b.name,
              b.owner.fullName,
              b.category,
              placeOf(b),
              formatDate(b.registeredAt),
              <StateTag key="check" look={verifications[b.verification]} />,
            ],
            actions: (
              <RowMenu
                name={b.name}
                actions={[
                  { label: "View details", onClick: open },
                  {
                    label: "View owner",
                    onClick: () =>
                      setSelected({
                        type: "person",
                        id: b.owner.id,
                        name: b.owner.fullName,
                        text: `Owner of ${b.name}`,
                      }),
                  },
                ]}
              />
            ),
          };
        }}
      />
      <RegisterBusinessModal
        open={registering}
        onClose={() => setRegistering(false)}
      />
      <RecordPanel record={selected} onClose={() => setSelected(null)} />
    </>
  );
}
