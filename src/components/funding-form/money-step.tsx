"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "nextjs-toploader/app";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { textLink } from "@/components/site/section";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, TextArea } from "@/components/ui/field";
import { useSaveDraft } from "@/hooks/mutations/use-apply-for-funding";
import { formatNaira, formatNumber } from "@/lib/format";
import type {
  ApplicationRecord,
  FundingProgramme,
} from "@/interfaces/funding.interface";
import {
  ApplyStep,
  finished,
  StepButtons,
  StepCard,
  stepHref,
} from "./apply-page";

/** Both may stay empty while this is a draft. "₦750,000" and "750000" are the same. */
const schema = (max: number) =>
  z.object({
    amountRequested: z
      .string()
      .transform((s) => s.replace(/[₦,\s]/g, ""))
      .refine((s) => /^\d*$/.test(s), "Use numbers only, like 250,000.")
      .transform((s) => (s ? Number(s) : null))
      .refine((n) => n !== 0, "Enter more than zero.")
      .refine(
        (n) => n === null || n <= max,
        `This programme offers up to ${formatNaira(max)}.`,
      ),
    purpose: z.string().trim().max(2000, "Keep this under 2000 characters."),
  });
type Values = ReturnType<typeof schema>;

export function MoneyStep({
  draft,
  programme,
  closeHref,
}: {
  draft: ApplicationRecord;
  programme: FundingProgramme;
  closeHref: string;
}) {
  const router = useRouter();
  const save = useSaveDraft();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<z.input<Values>, unknown, z.output<Values>>({
    resolver: zodResolver(schema(programme.maxAmount)),
    defaultValues: {
      amountRequested:
        draft.amountRequested === null
          ? ""
          : formatNumber(draft.amountRequested),
      purpose: draft.purpose ?? "",
    },
  });

  const submit = (leaving: boolean) =>
    handleSubmit(({ amountRequested, purpose }) => {
      if (!leaving) {
        if (!purpose)
          setError(
            "purpose",
            { message: "Say how you will use the money." },
            { shouldFocus: true },
          );
        if (!amountRequested)
          setError(
            "amountRequested",
            { message: "Enter the amount you need." },
            { shouldFocus: true },
          );
        if (!purpose || !amountRequested) return;
      }
      save.mutate(
        { id: draft.id, amountRequested, purpose: purpose || null },
        {
          onSuccess: () => {
            if (leaving) toast.success("Draft saved.");
            router.push(leaving ? closeHref : stepHref(draft.id, "documents"));
          },
        },
      );
    });

  return (
    <ApplyStep
      step="money"
      programme={programme}
      draft={draft}
      done={finished(draft)}
      exit={
        <button
          type="button"
          disabled={save.isPending}
          onClick={submit(true)}
          className={textLink}
        >
          Save and close
        </button>
      }
    >
      <StepCard
        title="What do you need the money for?"
        text="Be exact. Reviewers compare this with your documents."
      >
        <form noValidate onSubmit={submit(false)} className="mt-5">
          <div className="grid gap-5">
            <div>
              <Field
                label="How much do you need? (₦)"
                inputMode="numeric"
                placeholder="250,000"
                aria-describedby="amount-hint"
                error={errors.amountRequested?.message}
                {...register("amountRequested")}
              />
              <p id="amount-hint" className="mt-1.5 text-[13px] text-muted">
                Up to {formatNaira(programme.maxAmount)}
              </p>
            </div>
            <div>
              <TextArea
                label="How will you use it?"
                rows={6}
                aria-describedby="purpose-hint"
                error={errors.purpose?.message}
                {...register("purpose")}
              />
              <p id="purpose-hint" className="mt-1.5 text-[13px] text-muted">
                Say what you will buy, what each thing costs and what will
                change for you.
              </p>
            </div>
          </div>
          <StepButtons>
            <ButtonLink href={stepHref(draft.id, "business")} variant="outline">
              Back
            </ButtonLink>
            <Button pending={save.isPending}>Save and continue</Button>
          </StepButtons>
        </form>
      </StepCard>
    </ApplyStep>
  );
}
