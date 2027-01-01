import type { Metadata } from "next";
import { MyJobs } from "@/components/employer/my-jobs";

export const metadata: Metadata = { title: "Jobs" };

export default function JobsPage() {
  return <MyJobs />;
}
