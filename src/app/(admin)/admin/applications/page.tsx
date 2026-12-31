import type { Metadata } from "next";
import { FundingReview } from "@/components/admin/funding-review";

export const metadata: Metadata = { title: "Applications" };

export default function ApplicationsPage() {
  return <FundingReview />;
}
