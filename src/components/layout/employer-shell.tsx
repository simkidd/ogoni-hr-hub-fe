"use client";
import { useCompany } from "@/hooks/queries/use-company";
import { useMyJobs } from "@/hooks/queries/use-hiring";
import { totalOf } from "@/lib/hiring";
import { employerMenu } from "./member-menu";
import { MemberShell } from "./member-shell";

/** The employer's menu, with how many applicants wait for an answer. */
export function EmployerShell({ children }: { children: React.ReactNode }) {
  const jobs = useMyJobs().data ?? [];
  const company = useCompany().data;
  return (
    <MemberShell
      items={employerMenu({ toReview: totalOf(jobs, "SUBMITTED") })}
      caption={company?.name ?? "Employer"}
      installText="Quick access to your applicants"
    >
      {children}
    </MemberShell>
  );
}
