import type { Metadata } from "next";
import { FundingList } from "@/components/dashboard/funding-list";
import { MyTrade } from "@/components/dashboard/my-trade";

export const metadata: Metadata = { title: "Funding" };

export default function FundingPage() {
  return (
    <FundingList base="/dashboard/artisan">
      <MyTrade />
    </FundingList>
  );
}
