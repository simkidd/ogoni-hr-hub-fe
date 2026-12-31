import type { Metadata } from "next";
import { Mentoring } from "@/components/dashboard/mentoring";

export const metadata: Metadata = { title: "Mentors" };

export default function MentorsPage() {
  return <Mentoring />;
}
