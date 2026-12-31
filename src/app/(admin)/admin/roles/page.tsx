import type { Metadata } from "next";
import { StaffAccounts } from "@/components/admin/staff-accounts";

export const metadata: Metadata = { title: "Users" };

export default function UsersPage() {
  return <StaffAccounts />;
}
