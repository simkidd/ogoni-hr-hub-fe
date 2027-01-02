"use client";
import { useRouter } from "nextjs-toploader/app";
import { useState } from "react";
import { Nothing } from "@/components/dashboard/parts";
import { textLink } from "@/components/site/section";
import { ButtonLink } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { QueryState } from "@/components/ui/query-state";
import {
  useDeleteDraft,
  useSendApplication,
} from "@/hooks/mutations/use-apply-for-funding";
import { useMyBusinesses } from "@/hooks/queries/use-businesses";
import {
  useMyApplication,
  useMyApplications,
  useProgramme,
} from "@/hooks/queries/use-funding";
import { useApplicant } from "@/hooks/use-applicant";
import {
  ApplyShell,
  ApplyStep,
  CloseLink,
  finished,
  steps,
  type Step,
} from "./apply-page";
import { BusinessStep } from "./business-step";
import { CheckStep } from "./check-step";
import { DocumentsStep } from "./documents-step";
import { MoneyStep } from "./money-step";

/** The first step of a new application. Nothing is saved until a business is chosen. */
export function NewApplication({ programmeId }: { programmeId?: string }) {
  const { base } = useApplicant();
  const programme = useProgramme(programmeId);
  const businesses = useMyBusinesses();
  const applications = useMyApplications();
  const exit = <CloseLink href={`${base}/funding`} />;
  const p = programme.data;

  if (!programmeId || (p && p.status !== "OPEN"))
    return (
      <ApplyShell exit={exit}>
        <Message
          title={
            p
              ? "This programme is not taking applications right now"
              : "Choose a programme first"
          }
          text="See the grants and loans that are open now."
          href={`${base}/funding`}
          label="Find funding"
        />
      </ApplyShell>
    );
  if (!p || !businesses.data || !applications.data)
    return (
      <ApplyShell exit={exit}>
        <QueryState queries={[programme, businesses, applications]}>
          {() => null}
        </QueryState>
      </ApplyShell>
    );
  return (
    <ApplyStep step="business" programme={p} exit={exit}>
      <BusinessStep
        programme={p}
        businesses={businesses.data}
        applications={applications.data}
      />
    </ApplyStep>
  );
}

/** A draft, one step at a time. */
export function DraftApplication({ id, step }: { id: string; step?: string }) {
  const router = useRouter();
  const { base } = useApplicant();
  const application = useMyApplication(id);
  const a = application.data;
  const programme = useProgramme(a?.programme.id);
  const businesses = useMyBusinesses();
  const applications = useMyApplications();
  // Here and not in the last step, which goes away once the application is sent.
  const send = useSendApplication();
  const remove = useDeleteDraft();
  const [deleting, setDeleting] = useState(false);
  // Where a draft opens when the address does not say. It stays, so saving does not move the page.
  const [opened, setOpened] = useState<Step>();

  const list = `${base}/applications`;
  const exit = <CloseLink href={list} />;
  const p = programme.data;

  if (a && a.status !== "DRAFT")
    return (
      <ApplyShell exit={exit}>
        <Message
          title="Your application is sent"
          text={`${a.programme.name}, ${a.reference}. You can follow each step in Applications.`}
          href={list}
          label="Track application"
        />
      </ApplyShell>
    );
  if (!a || !p || !businesses.data || !applications.data)
    return (
      <ApplyShell exit={exit}>
        <QueryState
          queries={[application, programme, businesses, applications]}
        >
          {() => null}
        </QueryState>
      </ApplyShell>
    );

  const done = finished(a);
  const first = opened ?? steps.find((s) => !done.includes(s)) ?? "check";
  if (!opened) setOpened(first);
  const at = steps.find((s) => s === step) ?? first;
  if (at === "money")
    return <MoneyStep draft={a} programme={p} closeHref={list} />;
  return (
    <>
      <ApplyStep step={at} programme={p} draft={a} done={done} exit={exit}>
        <div className="grid min-w-0 gap-4">
          {at === "business" && (
            <BusinessStep
              programme={p}
              draft={a}
              businesses={businesses.data}
              applications={applications.data}
            />
          )}
          {at === "documents" && <DocumentsStep draft={a} />}
          {at === "check" && (
            <CheckStep
              draft={a}
              programme={p}
              pending={send.isPending}
              onSend={() =>
                send.mutate(id, { onSuccess: () => router.replace(list) })
              }
            />
          )}
          <p className="text-[15px]">
            <button
              type="button"
              onClick={() => setDeleting(true)}
              className={textLink}
            >
              Delete this draft
            </button>
          </p>
        </div>
      </ApplyStep>
      <ConfirmModal
        open={deleting}
        title="Delete this draft?"
        text="Your answers and the files you added will be deleted. You can start again while the programme is open."
        confirmLabel="Delete draft"
        danger
        pending={remove.isPending}
        onClose={() => setDeleting(false)}
        onConfirm={() =>
          remove.mutate(id, { onSuccess: () => router.replace(list) })
        }
      />
    </>
  );
}

const Message = ({
  title,
  text,
  href,
  label,
}: {
  title: string;
  text: string;
  href: string;
  label: string;
}) => (
  <div className="grid justify-items-start gap-5">
    <h1 className="font-display text-[28px] leading-tight font-bold tracking-[-0.03em] sm:text-4xl">
      {title}
    </h1>
    <Nothing>{text}</Nothing>
    <ButtonLink href={href}>{label}</ButtonLink>
  </div>
);
