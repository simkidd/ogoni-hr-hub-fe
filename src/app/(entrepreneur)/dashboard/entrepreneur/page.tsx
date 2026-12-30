import type { Metadata } from "next";
import { EntrepreneurDashboard } from "@/components/dashboard/entrepreneur-dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function EntrepreneurDashboardPage() {
  return <EntrepreneurDashboard />;
}
