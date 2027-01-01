import type { Metadata } from "next";
import { SavedPeople } from "@/components/employer/saved-people";

export const metadata: Metadata = { title: "Saved" };

export default function SavedPage() {
  return <SavedPeople />;
}
