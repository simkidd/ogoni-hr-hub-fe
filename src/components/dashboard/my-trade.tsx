"use client";
import { useState } from "react";
import { BusinessModal } from "@/components/business/business-modal";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import { useMyBusinesses } from "@/hooks/queries/use-businesses";
import { joined, placeOf } from "@/lib/format";
import type { MyBusiness } from "@/interfaces/business.interface";
import type { Verification } from "@/interfaces/verification.interface";
import { Box } from "./parts";

const notes: Record<Exclude<Verification, "VERIFIED">, string> = {
  PENDING:
    "An officer is checking it. You can start an application now and send it after that.",
  CHANGES_REQUESTED:
    "An officer asked for a change. Ask at your community centre, then edit and save it again.",
  REJECTED: "It was not approved. Your community centre can tell you why.",
};

/** What an artisan applies with. It is kept as a business, and an officer checks it once. */
export function MyTrade() {
  const trades = useMyBusinesses().data;
  const [form, setForm] = useState<{ business?: MyBusiness } | null>(null);
  if (!trades) return null;
  return (
    <Box title="Your trade">
      {trades.length ? (
        <ul className="divide-y divide-line">
          {trades.map((t) => (
            <li
              key={t.id}
              className="flex flex-wrap items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0 text-[15px]">
                <p className="font-semibold">
                  {t.name}
                  <VerifiedBadge status={t.verification} />
                </p>
                <p className="text-muted">
                  {joined(", ", t.category, placeOf(t))}
                </p>
                {t.verification !== "VERIFIED" && (
                  <p className="mt-1">{notes[t.verification]}</p>
                )}
              </div>
              <Button
                type="button"
                variant="outline"
                aria-label={`Edit ${t.name}`}
                onClick={() => setForm({ business: t })}
              >
                Edit
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p className="max-w-2xl text-[15px] text-muted">
            You apply for funding with your trade, like welding or tailoring.
            Add it once, and an officer checks it.
          </p>
          <Button type="button" variant="outline" onClick={() => setForm({})}>
            Add your trade
          </Button>
        </div>
      )}
      <BusinessModal open={form} onClose={() => setForm(null)} />
    </Box>
  );
}
