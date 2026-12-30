import type { Metadata } from "next";
import { VerificationQueue } from "@/components/admin/verification-queue";

export const metadata: Metadata = { title: "To verify" };

export default function VerifyPage() {
  return <VerificationQueue />;
}
