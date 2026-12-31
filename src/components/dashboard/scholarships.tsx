"use client";
import { useState } from "react";
import { toast } from "sonner";
import { textLink } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { FormModal } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import {
  useApplyForScholarship,
  useWithdrawScholarship,
} from "@/hooks/mutations/use-support-actions";
import {
  useMyScholarships,
  useOpenScholarships,
} from "@/hooks/queries/use-scholarships";
import { formatDate, formatNaira, joined } from "@/lib/format";
import type {
  Scholarship,
  ScholarshipApplication,
} from "@/interfaces/scholarship.interface";
import { card, Nothing, PageHead, Panel, Tag } from "./parts";
import {
  canWithdraw,
  opportunityStatuses,
  StatementForm,
} from "./statement-form";

export function Scholarships() {
  const scholarships = useOpenScholarships();
  const mine = useMyScholarships();
  const [chosen, setChosen] = useState<Scholarship | null>(null);
  const [leaving, setLeaving] = useState<ScholarshipApplication | null>(null);
  const apply = useApplyForScholarship();
  const withdraw = useWithdrawScholarship();
  const close = () => setChosen(null);
  return (
    <>
      <PageHead
        title="Scholarships"
        intro="Money for school and training. You do not pay it back."
      />
      <QueryState queries={[scholarships, mine]}>
        {() => {
          const active = mine.data!.filter((a) => a.status !== "WITHDRAWN");
          const open = scholarships.data!.filter(
            (s) => !active.some((a) => a.scholarship.id === s.id),
          );
          return (
            <>
              {active.length > 0 && (
                <Panel title="Your applications">
                  <ul className="grid gap-4">
                    {active.map((a) => (
                      <Mine
                        key={a.id}
                        application={a}
                        onWithdraw={() => setLeaving(a)}
                      />
                    ))}
                  </ul>
                </Panel>
              )}
              <Panel title="Open scholarships">
                {open.length ? (
                  <ul className="grid gap-4 xl:grid-cols-2">
                    {open.map((s) => (
                      <Open
                        key={s.id}
                        scholarship={s}
                        onApply={() => setChosen(s)}
                      />
                    ))}
                  </ul>
                ) : (
                  <Nothing>
                    There are no other open scholarships right now.
                  </Nothing>
                )}
              </Panel>
            </>
          );
        }}
      </QueryState>
      <FormModal
        open={!!chosen}
        onClose={close}
        title={chosen ? `Apply for ${chosen.name}` : "Apply"}
        text={chosen ? chosen.eligibility : ""}
      >
        {chosen && (
          <StatementForm
            id={chosen.id}
            label="Why should you get this scholarship? (optional)"
            apply={apply}
            onClose={close}
          />
        )}
      </FormModal>
      <ConfirmModal
        open={!!leaving}
        title="Withdraw your application?"
        text={`The sponsor will no longer consider you for ${leaving?.scholarship.name ?? "this scholarship"}.`}
        confirmLabel="Withdraw"
        danger
        pending={withdraw.isPending}
        onClose={() => setLeaving(null)}
        onConfirm={() =>
          leaving &&
          withdraw.mutate(leaving.id, {
            onSuccess: () => {
              toast.success("Application withdrawn.");
              setLeaving(null);
            },
          })
        }
      />
    </>
  );
}

function Open({
  scholarship: s,
  onApply,
}: {
  scholarship: Scholarship;
  onApply: () => void;
}) {
  return (
    <li className={`${card} flex flex-col p-5`}>
      <h3 className="font-display text-lg font-semibold tracking-[-0.01em]">
        {s.name}
      </h3>
      <p className="text-sm text-muted">{s.sponsor}</p>
      {s.amount !== null && (
        <p className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-forest">
          {formatNaira(s.amount)}
        </p>
      )}
      <p className="mt-3 text-[15px]">{s.description}</p>
      <p className="mt-3 text-sm">
        <span className="font-semibold">Who can apply:</span> {s.eligibility}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
        <Button
          type="button"
          variant="outline"
          aria-label={`Apply: ${s.name}`}
          onClick={onApply}
        >
          Apply
        </Button>
        {s.closesAt && (
          <span className="text-sm text-muted">
            Closes {formatDate(s.closesAt)}
          </span>
        )}
      </div>
    </li>
  );
}

function Mine({
  application: { status, submittedAt, scholarship: s },
  onWithdraw,
}: {
  application: ScholarshipApplication;
  onWithdraw: () => void;
}) {
  const [label, tone] = opportunityStatuses[status];
  return (
    <li className={`${card} p-5`}>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div>
          <h3 className="font-semibold">{s.name}</h3>
          <p className="text-sm text-muted">
            {joined(
              ", ",
              s.sponsor,
              s.amount !== null && formatNaira(s.amount),
              `sent ${formatDate(submittedAt)}`,
            )}
          </p>
        </div>
        <Tag tone={tone}>{status === "ACCEPTED" ? "Awarded" : label}</Tag>
      </div>
      {canWithdraw({ status }) && (
        <button
          type="button"
          aria-label={`Withdraw: ${s.name}`}
          onClick={onWithdraw}
          className={`${textLink} mt-3 text-[15px]`}
        >
          Withdraw
        </button>
      )}
    </li>
  );
}
