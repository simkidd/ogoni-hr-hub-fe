import type { Metadata } from "next";
import { MyCv } from "@/components/dashboard/my-cv";

export const metadata: Metadata = { title: "My CV" };

export default function CvPage() {
  return <MyCv />;
}
