import type { Metadata } from "next";
import { DiasporaDashboard } from "@/components/diaspora/diaspora-dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function DiasporaPage() {
  return <DiasporaDashboard />;
}
