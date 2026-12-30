import type { Metadata } from "next";
import { StaffAuthShell } from "@/components/layout/staff-auth-shell";

export const metadata: Metadata = { title: "Staff log in", robots: { index: false, follow: false } };

export default function AdminAuthLayout({ children }: { children: React.ReactNode }) {
  return <StaffAuthShell>{children}</StaffAuthShell>;
}
