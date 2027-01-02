import type { Metadata } from "next";
import { ScholarshipApplicants } from "@/components/admin/applicants";

export const metadata: Metadata = { title: "Applicants" };

export default async function ScholarshipApplicantsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <ScholarshipApplicants id={(await params).id} />;
}
