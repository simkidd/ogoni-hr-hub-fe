import type { Metadata } from "next";
import { SavedItems } from "@/components/dashboard/saved-items";

export const metadata: Metadata = { title: "Saved" };

export default function SavedPage() {
  return <SavedItems jobsBase="/dashboard/professional" />;
}
