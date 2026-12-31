import type { Metadata } from "next";
import { JobApplications } from "@/components/dashboard/job-applications";

export const metadata: Metadata = { title: "Applications" };

export default function ApplicationsPage() {
  return <JobApplications base="/dashboard/professional" />;
}
