import type { Metadata } from "next";
import { TrainingList } from "@/components/admin/training-list";

export const metadata: Metadata = { title: "Training" };

export default function TrainingPage() {
  return <TrainingList />;
}
