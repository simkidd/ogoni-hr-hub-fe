import type { Metadata } from "next";
import { JobList } from "@/components/dashboard/job-list";

export const metadata: Metadata = { title: "Jobs" };

export default function JobsPage() {
  return <JobList base="/dashboard/professional" />;
}
