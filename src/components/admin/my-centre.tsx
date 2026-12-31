"use client";
import { useState } from "react";
import { card, Nothing, PageHead } from "@/components/dashboard/parts";
import { Button } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { DashboardSkeleton } from "@/components/ui/skeleton";
import { useMyCentres } from "@/hooks/queries/use-centres";
import { placeOf, today } from "@/lib/format";
import type { MyCentre as Centre } from "@/interfaces/directory.interface";
import { PeopleList } from "./people-list";
import { RegisterBusinessModal } from "./register-business";
import { noCentre, RegisterPersonModal } from "./register-person";
import { centreStates, StateTag } from "./tags";

/** The first page of a registration officer. */
export function MyCentre() {
  const centres = useMyCentres();
  const [registering, setRegistering] = useState<"person" | "business" | null>(
    null,
  );
  const close = () => setRegistering(null);
  return (
    <QueryState queries={[centres]} skeleton={<DashboardSkeleton />}>
      {() => {
        const list = centres.data!;
        return (
          <>
            <PageHead
              title={list.length === 1 ? list[0].name : "My centres"}
              intro={`${today()}.`}
            >
              {list.length > 0 && (
                <div className="flex flex-wrap gap-2.5">
                  <Button
                    type="button"
                    onClick={() => setRegistering("person")}
                  >
                    Register a person
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setRegistering("business")}
                  >
                    Register a business
                  </Button>
                </div>
              )}
            </PageHead>
            {list.length ? (
              <>
                {list.map((centre) => (
                  <Numbers key={centre.id} centre={centre} />
                ))}
                <section className="grid gap-4.5">
                  <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">
                    People registered here
                  </h2>
                  <PeopleList />
                </section>
                <RegisterPersonModal
                  open={registering === "person"}
                  onClose={close}
                />
                <RegisterBusinessModal
                  open={registering === "business"}
                  onClose={close}
                />
              </>
            ) : (
              <Nothing>{noCentre}</Nothing>
            )}
          </>
        );
      }}
    </QueryState>
  );
}

function Numbers({ centre }: { centre: Centre }) {
  const numbers: [string, number][] = [
    ["Registered today", centre.today],
    ["Registered in all", centre.total],
    ["Waiting for a check", centre.pending],
  ];
  return (
    <section className={`${card} p-5`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <h2 className="font-display text-[19px] font-semibold tracking-[-0.02em]">
          {centre.name}
        </h2>
        <StateTag look={centreStates[centre.status]} />
        <p className="text-muted">{placeOf(centre)}</p>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-4">
        {numbers.map(([label, count]) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="font-display text-[33px] leading-tight font-bold tracking-[-0.02em] text-forest">
              {count}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
