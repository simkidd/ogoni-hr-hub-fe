import type { Metadata } from "next";
import { MyMentoring } from "@/components/diaspora/my-mentoring";

export const metadata: Metadata = { title: "Mentoring" };

export default function MentoringPage() {
  return <MyMentoring />;
}
