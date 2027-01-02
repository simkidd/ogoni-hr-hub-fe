"use client";
import { useRouter } from "nextjs-toploader/app";
import { useState } from "react";
import { BusinessModal } from "@/components/business/business-modal";
import { Facts } from "@/components/dashboard/record-parts";
import { Tag } from "@/components/dashboard/parts";
import { textLink } from "@/components/site/section";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import {
  useSaveDraft,
  useStartApplication,
} from "@/hooks/mutations/use-apply-for-funding";
import { useApplicant } from "@/hooks/use-applicant";
import { joined, placeOf, years } from "@/lib/format";
import type { MyBusiness } from "@/interfaces/business.interface";
import type {
  FundingApplication,
  FundingProgramme,
} from "@/interfaces/funding.interface";
import { StepButtons, StepCard, stepHref } from "./apply-page";

/** Chooses the business or trade. Saving it for the first time starts the application. */
export function BusinessStep({
  programme,
  draft,
  businesses,
  applications,
}: {
  programme: FundingProgramme;
  draft?: { id: string; business: { id: string } };
  businesses: MyBusiness[];
  applications: FundingApplication[];
}) {
  const router = useRouter();
  const { noun } = useApplicant();
  const start = useStartApplication();
  const save = useSaveDraft();
  const [picked, setPicked] = useState(draft?.business.id);
  const [form, setForm] = useState<{ business?: MyBusiness } | null>(null);

  /** Another application this business already has for this programme. */
  const other = (b: MyBusiness) =>
    applications.find(
      (a) =>
        a.id !== draft?.id &&
        a.business.id === b.id &&
        a.programme.id === programme.id &&
        a.status !== "REJECTED",
    );
  // A new application can go on with an old draft, but a draft cannot take the place of another.
  const blocked = (b: MyBusiness) => {
    const found = other(b);
    return !!found && (!!draft || found.status !== "DRAFT");
  };
  const chosen =
    businesses.find((b) => b.id === picked) ??
    businesses.find((b) => !blocked(b));

  const next = (id: string) => router.push(stepHref(id, "money"));
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chosen) return;
    const started = other(chosen);
    if (!draft && started) next(started.id);
    else if (!draft)
      start.mutate(
        { programmeId: programme.id, businessId: chosen.id },
        { onSuccess: ({ id }) => next(id) },
      );
    else if (draft.business.id === chosen.id) next(draft.id);
    else
      save.mutate(
        { id: draft.id, businessId: chosen.id },
        { onSuccess: () => next(draft.id) },
      );
  };

  return (
    <StepCard
      title={
        businesses.length
          ? `Which ${noun} is this for?`
          : `Add your ${noun} first`
      }
      text={
        businesses.length
          ? "The reviewer sees these details, so check they are up to date."
          : noun === "trade"
            ? "Say what work you do and where. An officer checks it once, and then you can send your application."
            : "An officer checks it once, and then you can send your application."
      }
    >
      {businesses.length > 0 && (
        <form onSubmit={submit}>
          <fieldset className="mt-4 grid gap-3">
            <legend className="sr-only">Choose one</legend>
            {businesses.map((b) => {
              const off = blocked(b);
              const on = chosen?.id === b.id;
              return (
                <label
                  key={b.id}
                  className={`flex items-center gap-3.5 rounded border px-4 py-3 ${on ? "border-forest bg-[#f3f9f4] shadow-[inset_0_0_0_1px_var(--color-forest)]" : "border-rule"} ${off ? "text-muted" : "cursor-pointer hover:border-forest"}`}
                >
                  <input
                    type="radio"
                    name="business"
                    value={b.id}
                    checked={on}
                    disabled={off}
                    onChange={() => setPicked(b.id)}
                    className="size-4.5 shrink-0 accent-forest"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="font-semibold">{b.name}</span>
                    <VerifiedBadge status={b.verification} />
                    <span className="block text-sm text-muted">
                      {joined(", ", b.category, placeOf(b))}
                    </span>
                  </span>
                  {off ? (
                    <Tag>
                      {other(b)?.status === "DRAFT"
                        ? "Has its own draft"
                        : "Already applied"}
                    </Tag>
                  ) : (
                    other(b) && <Tag tone="now">Draft started</Tag>
                  )}
                </label>
              );
            })}
          </fieldset>
          {chosen && (
            <div className="mt-5 text-[15px]">
              <Facts
                rows={[
                  [
                    "Running for",
                    chosen.yearsOperating === null
                      ? "Not added"
                      : years(chosen.yearsOperating),
                  ],
                  [
                    "People employed",
                    chosen.employeeCount?.toString() ?? "Not added",
                  ],
                  ["About", chosen.description],
                ]}
              />
            </div>
          )}
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {chosen && (
              <button
                type="button"
                onClick={() => setForm({ business: chosen })}
                className={textLink}
              >
                Change these details
              </button>
            )}
            <button
              type="button"
              onClick={() => setForm({})}
              className={textLink}
            >
              Add another {noun}
            </button>
          </p>
          <StepButtons>
            <Button
              disabled={!chosen}
              pending={start.isPending || save.isPending}
            >
              Save and continue
            </Button>
          </StepButtons>
        </form>
      )}
      {!businesses.length && (
        <Button type="button" className="mt-5" onClick={() => setForm({})}>
          Add your {noun}
        </Button>
      )}
      <BusinessModal
        open={form}
        onClose={() => setForm(null)}
        onSaved={(b) => setPicked(b.id)}
      />
    </StepCard>
  );
}
