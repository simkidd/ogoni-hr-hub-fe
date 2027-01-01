import type { Metadata } from "next";
import { FindTalent } from "@/components/employer/find-talent";

export const metadata: Metadata = { title: "Find talent" };

export default function TalentPage() {
  return <FindTalent />;
}
