import type { Metadata } from "next";
import { ScholarshipList } from "@/components/admin/scholarship-list";

export const metadata: Metadata = { title: "Scholarships" };

export default function ScholarshipsPage() {
  return <ScholarshipList />;
}
