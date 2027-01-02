import type { Metadata } from "next";
import { ArtisanApplications } from "@/components/dashboard/artisan-applications";

export const metadata: Metadata = { title: "Applications" };

export default function ApplicationsPage() {
  return <ArtisanApplications />;
}
