import type { Metadata } from "next";
import { SummitList } from "@/components/admin/summit-list";

export const metadata: Metadata = { title: "Summit list" };

export default function SummitPage() {
  return <SummitList />;
}
