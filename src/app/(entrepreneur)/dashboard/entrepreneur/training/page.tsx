import type { Metadata } from "next";
import { TrainingAndMentors } from "@/components/dashboard/training-and-mentors";

export const metadata: Metadata = { title: "Training" };

export default function TrainingAndMentorsPage() {
  return <TrainingAndMentors />;
}
