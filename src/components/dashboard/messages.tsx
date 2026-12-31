"use client";
import { Mail, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { textLink } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { useMarkEnquiry } from "@/hooks/mutations/use-support-actions";
import { useEnquiries } from "@/hooks/queries/use-enquiries";
import { formatRecent, joined } from "@/lib/format";
import type { Enquiry } from "@/interfaces/enquiry.interface";
import { PageButtons } from "./page-buttons";
import { card, Initials, Nothing, PageHead, Tag, type Tone } from "./parts";

const statuses: Record<Enquiry["status"], [label: string, tone: Tone]> = {
  NEW: ["New", "now"],
  READ: ["Read", "plain"],
  REPLIED: ["Replied", "good"],
};

/** Enquiries sent from the public pages. The reply goes by email or phone, not through this site. */
export function Messages() {
  const [page, setPage] = useState(1);
  const enquiries = useEnquiries(page);
  return (
    <>
      <PageHead
        title="Messages"
        intro="Reply by email or phone, then mark the message as replied."
      />
      <QueryState queries={[enquiries]}>
        {() =>
          enquiries.data!.items.length ? (
            <>
              <ul className="grid gap-4">
                {enquiries.data!.items.map((e) => (
                  <Message key={e.id} enquiry={e} />
                ))}
              </ul>
              {enquiries.data!.meta.totalPages > 1 && (
                <div className={card}>
                  <PageButtons meta={enquiries.data!.meta} onPage={setPage} />
                </div>
              )}
            </>
          ) : (
            <Nothing>
              No messages yet. People write to you from your public page.
            </Nothing>
          )
        }
      </QueryState>
    </>
  );
}

function Message({ enquiry: e }: { enquiry: Enquiry }) {
  const mark = useMarkEnquiry();
  const [label, tone] = statuses[e.status];
  const contact = `${textLink} inline-flex min-h-11 items-center gap-2 break-all`;
  const button = (status: "READ" | "REPLIED", text: string) => (
    <Button
      type="button"
      variant="outline"
      aria-label={`${text}: ${e.name}`}
      pending={mark.isPending && mark.variables.status === status}
      disabled={mark.isPending}
      onClick={() =>
        mark.mutate(
          { id: e.id, status },
          { onSuccess: () => toast.success("Message updated.") },
        )
      }
    >
      {text}
    </Button>
  );
  return (
    <li className={`${card} p-5 sm:p-6`}>
      <div className="flex items-start gap-3.5">
        <Initials name={e.name} />
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold">{e.name}</h2>
          <p className="text-sm text-muted">
            {joined(
              ", ",
              formatRecent(e.createdAt),
              e.business && `for ${e.business.name}`,
            )}
          </p>
        </div>
        <Tag tone={tone}>{label}</Tag>
      </div>
      <p className="mt-4 break-words whitespace-pre-line">{e.message}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4">
        {e.email && (
          <a href={`mailto:${e.email}`} className={contact}>
            <Mail aria-hidden className="size-4 shrink-0" />
            {e.email}
          </a>
        )}
        {e.phone && (
          <a href={`tel:${e.phone}`} className={contact}>
            <Phone aria-hidden className="size-4 shrink-0" />
            {e.phone}
          </a>
        )}
        {e.status !== "REPLIED" && (
          <div className="flex flex-wrap gap-3 sm:ml-auto">
            {e.status === "NEW" && button("READ", "Mark as read")}
            {button("REPLIED", "Mark as replied")}
          </div>
        )}
      </div>
    </li>
  );
}
