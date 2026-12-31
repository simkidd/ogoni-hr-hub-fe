import type { Metadata } from "next";
import { ArtisanDashboard } from "@/components/dashboard/artisan-dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function ArtisanDashboardPage() {
  return <ArtisanDashboard />;
}
