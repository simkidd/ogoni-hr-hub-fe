import type { Metadata } from "next";
import { FundingList } from "@/components/dashboard/funding-list";

export const metadata: Metadata = { title: "Funding" };

export default function FundingListPage() {
  return <FundingList base="/dashboard/entrepreneur" />;
}
