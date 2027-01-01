import type { Metadata } from "next";
import { FindPeople } from "@/components/diaspora/find-people";

export const metadata: Metadata = { title: "Find talent" };

export default function TalentPage() {
  return <FindPeople />;
}
