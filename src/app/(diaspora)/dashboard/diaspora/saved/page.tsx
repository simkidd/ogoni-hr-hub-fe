import type { Metadata } from "next";
import { DiasporaSavedPeople } from "@/components/diaspora/saved-people";

export const metadata: Metadata = { title: "Saved" };

export default function SavedPage() {
  return <DiasporaSavedPeople />;
}
