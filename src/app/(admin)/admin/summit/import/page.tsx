import type { Metadata } from "next";
import { SummitImport } from "@/components/admin/summit-import";

export const metadata: Metadata = { title: "Import a file" };

export default function SummitImportPage() {
  return <SummitImport />;
}
