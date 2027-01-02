"use client";
import { isShortlisted } from "@/components/dashboard/job-applications";
import { useNewMessages } from "@/hooks/queries/use-enquiries";
import { useMyApplications } from "@/hooks/queries/use-funding";
import { useMyJobApplications } from "@/hooks/queries/use-jobs";
import { useProfile } from "@/hooks/queries/use-profile";
import { artisanMenu } from "./member-menu";
import { MemberShell } from "./member-shell";

/** The artisan's menu, with what is waiting for them. */
export function ArtisanShell({ children }: { children: React.ReactNode }) {
  const applications = useMyJobApplications().data ?? [];
  const funding = useMyApplications().data ?? [];
  const newMessages = useNewMessages().data?.meta.total ?? 0;
  const work = useProfile().data?.work;
  return (
    <MemberShell
      items={artisanMenu({
        shortlisted: applications.filter(isShortlisted).length,
        drafts: funding.filter((a) => a.status === "DRAFT").length,
        newMessages,
      })}
      caption={work?.occupation ?? "Artisan"}
      installText="Quick access to jobs and messages"
    >
      {children}
    </MemberShell>
  );
}
