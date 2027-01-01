import type { Metadata } from "next";
import { EmployerDashboard } from "@/components/employer/employer-dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function EmployerPage() {
  return <EmployerDashboard />;
}
