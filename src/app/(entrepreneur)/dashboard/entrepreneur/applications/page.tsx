import type { Metadata } from "next";
import { FundingApplications } from "@/components/dashboard/funding-applications";

export const metadata: Metadata = { title: "Applications" };

export default function FundingApplicationsPage() {
  return <FundingApplications />;
}
