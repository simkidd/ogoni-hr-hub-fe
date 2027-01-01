import type { Metadata } from "next";
import { Applicants } from "@/components/employer/applicants";

export const metadata: Metadata = { title: "Applicants" };

export default function ApplicantsPage() {
  return <Applicants />;
}
