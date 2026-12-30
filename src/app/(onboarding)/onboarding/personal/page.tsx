import type { Metadata } from "next";
import { PersonalForm } from "@/components/onboarding/personal-form";

export const metadata: Metadata = { title: "Personal information" };

export default function PersonalPage() {
  return <PersonalForm />;
}
