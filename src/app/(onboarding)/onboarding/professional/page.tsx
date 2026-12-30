import type { Metadata } from "next";
import { WorkForm } from "@/components/onboarding/work-form";

export const metadata: Metadata = { title: "Professional information" };

export default function ProfessionalPage() {
  return <WorkForm />;
}
