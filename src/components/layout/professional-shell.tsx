"use client";
import { isShortlisted } from "@/components/dashboard/job-applications";
import { useNewMessages } from "@/hooks/queries/use-enquiries";
import { useMyJobApplications } from "@/hooks/queries/use-jobs";
import { useAdviceRequests } from "@/hooks/queries/use-mentorship";
import { useProfile } from "@/hooks/queries/use-profile";
import { professionalMenu } from "./member-menu";
import { MemberShell } from "./member-shell";

/** The professional's menu, with what is waiting for them. */
export function ProfessionalShell({ children }: { children: React.ReactNode }) {
  const applications = useMyJobApplications().data ?? [];
  const newMessages = useNewMessages().data?.meta.total ?? 0;
  const requests = useAdviceRequests().data ?? [];
  const work = useProfile().data?.work;
  return (
    <MemberShell
      items={professionalMenu({
        shortlisted: applications.filter(isShortlisted).length,
        newMessages,
        adviceRequests: requests.filter((r) => r.status === "PENDING").length,
      })}
      caption={work?.occupation ?? "Professional"}
      installText="Quick access to jobs and messages"
    >
      {children}
    </MemberShell>
  );
}
