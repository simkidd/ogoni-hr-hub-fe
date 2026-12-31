"use client";
import { useMyBusinesses } from "@/hooks/queries/use-businesses";
import { useNewMessages } from "@/hooks/queries/use-enquiries";
import { useMyApplications } from "@/hooks/queries/use-funding";
import { entrepreneurMenu } from "./member-menu";
import { MemberShell } from "./member-shell";

/** The entrepreneur's menu, with what is waiting for them. */
export function EntrepreneurShell({ children }: { children: React.ReactNode }) {
  const applications = useMyApplications().data ?? [];
  const business = useMyBusinesses().data?.[0];
  const newMessages = useNewMessages().data?.meta.total ?? 0;
  return (
    <MemberShell
      items={entrepreneurMenu({
        drafts: applications.filter((a) => a.status === "DRAFT").length,
        newMessages,
      })}
      caption={business?.name ?? "Entrepreneur"}
      installText="Quick access to your funding"
    >
      {children}
    </MemberShell>
  );
}
