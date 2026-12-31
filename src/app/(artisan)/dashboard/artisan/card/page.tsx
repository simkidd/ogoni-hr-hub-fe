import type { Metadata } from "next";
import { MyWorkCard } from "@/components/dashboard/my-work-card";

export const metadata: Metadata = { title: "Work card" };

export default function WorkCardPage() {
  return <MyWorkCard />;
}
