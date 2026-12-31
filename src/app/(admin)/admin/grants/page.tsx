import type { Metadata } from "next";
import { Programmes } from "@/components/admin/programmes";

export const metadata: Metadata = { title: "Grants" };

export default function GrantsPage() {
  return <Programmes />;
}
