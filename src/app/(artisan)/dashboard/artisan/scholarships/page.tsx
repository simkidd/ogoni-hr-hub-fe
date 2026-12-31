import type { Metadata } from "next";
import { Scholarships } from "@/components/dashboard/scholarships";

export const metadata: Metadata = { title: "Scholarships" };

export default function ScholarshipsPage() {
  return <Scholarships />;
}
