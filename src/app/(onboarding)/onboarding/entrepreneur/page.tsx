import type { Metadata } from "next";
import { BusinessForm } from "@/components/onboarding/business-form";

export const metadata: Metadata = { title: "Your business" };

export default function EntrepreneurOnboardingPage() {
  return <BusinessForm />;
}
