"use client";
import { FileText, X } from "lucide-react";
import { textLink } from "@/components/site/section";
import { useOpenDocument } from "@/hooks/mutations/use-open-document";
import { documentTypes, formatDate } from "@/lib/format";
import type { Check, RecordDocument } from "@/interfaces/record.interface";
import { CutText } from "@/components/ui/tooltip";

/** The pieces of a side panel that shows one record. */
export function PanelHead({
  icon,
  title,
  text,
  onClose,
}: {
  icon?: React.ReactNode;
  title: React.ReactNode;
  text: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="flex items-center gap-3.5 border-b border-rule px-5 py-4 sm:px-6 sm:py-5">
      {icon}
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-[22px] leading-tight font-semibold tracking-[-0.02em]">
          {title}
        </h2>
        <p className="mt-0.5 text-muted">{text}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="-mr-2 grid size-10 shrink-0 place-items-center rounded hover:bg-sage"
      >
        <X aria-hidden className="size-5" strokeWidth={1.75} />
      </button>
    </div>
  );
}

export const PanelBody = ({ children }: { children: React.ReactNode }) => (
  <div className="flex-1 divide-y divide-line overflow-y-auto px-5 sm:px-6">
    {children}
  </div>
);

export const Part = ({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) => (
  <section className="py-4 text-[15px]">
    {title && (
      <h3 className="mb-2 font-display text-base font-semibold">{title}</h3>
    )}
    {children}
  </section>
);

/** A form that fills a side panel, with its buttons at the bottom. */
export const PanelForm = ({
  onSubmit,
  buttons,
  children,
}: {
  onSubmit: React.FormEventHandler;
  buttons: React.ReactNode;
  children: React.ReactNode;
}) => (
  <form noValidate onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
    <div className="grid flex-1 content-start gap-4.5 overflow-y-auto px-5 py-5 sm:px-6">
      {children}
    </div>
    <div className="grid border-t border-rule px-5 py-4 sm:px-6">{buttons}</div>
  </form>
);

/** Leaves out what is not known. */
export const Facts = ({
  rows,
}: {
  rows: [label: string, value: React.ReactNode][];
}) => (
  <dl className="grid grid-cols-[minmax(104px,auto)_1fr] gap-x-4 gap-y-1.5">
    {rows
      .filter(([, value]) => value)
      .map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-muted">{label}</dt>
          <dd className="min-w-0 font-medium break-words">{value}</dd>
        </div>
      ))}
  </dl>
);

export function Documents({ documents }: { documents: RecordDocument[] }) {
  const open = useOpenDocument();
  if (!documents.length)
    return <p className="text-muted">No documents were sent.</p>;
  return (
    <ul>
      {documents.map((d) => (
        <li key={d.id} className="flex min-h-11 items-center gap-3">
          <FileText
            aria-hidden
            className="size-5 shrink-0"
            strokeWidth={1.75}
          />
          <span className="min-w-0 flex-1">
            {documentTypes[d.type]}
            <CutText as="span" className="block text-sm text-muted">
              {d.fileName}
            </CutText>
          </span>
          <button
            type="button"
            aria-label={`Open ${documentTypes[d.type]}`}
            disabled={open.isPending}
            onClick={() => open.mutate(d.id)}
            className={`${textLink} min-h-11`}
          >
            Open
          </button>
        </li>
      ))}
    </ul>
  );
}

const results: Record<Check["status"], string> = {
  VERIFIED: "Approved",
  CHANGES_REQUESTED: "Changes asked for",
  REJECTED: "Rejected",
  PENDING: "Waiting",
};

/** Shows nothing when this is the first check. */
export function EarlierChecks({ checks }: { checks: Check[] }) {
  const done = checks.filter((c) => c.status !== "PENDING");
  if (!done.length) return null;
  return (
    <Part title="Earlier checks">
      <ul className="grid gap-3">
        {done.map((c) => (
          <li key={c.id}>
            <span className="font-semibold">{results[c.status]}</span>
            {c.reviewedBy && ` by ${c.reviewedBy.fullName}`}
            {c.reviewedAt && `, ${formatDate(c.reviewedAt)}`}
            {c.note && <p className="mt-0.5 text-muted">“{c.note}”</p>}
          </li>
        ))}
      </ul>
    </Part>
  );
}
