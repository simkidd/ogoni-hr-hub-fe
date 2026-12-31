import type { Metadata } from "next";
import { ProfessionalDashboard } from "@/components/dashboard/professional-dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function ProfessionalPage() {
  return <ProfessionalDashboard />;
}
