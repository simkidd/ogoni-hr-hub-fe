import type { Metadata } from "next";
import { EmployersList } from "@/components/admin/employers-list";

export const metadata: Metadata = { title: "Employers" };

export default function EmployersPage() {
  return <EmployersList />;
}
