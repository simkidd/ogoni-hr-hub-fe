import type { Metadata } from "next";
import { TrainingApplicants } from "@/components/admin/applicants";

export const metadata: Metadata = { title: "Applicants" };

export default async function TrainingApplicantsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <TrainingApplicants id={(await params).id} />;
}
