import type { Metadata } from "next";
import { MyCompany } from "@/components/employer/my-company";

export const metadata: Metadata = { title: "My company" };

export default function CompanyPage() {
  return <MyCompany />;
}
