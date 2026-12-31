import type { Metadata } from "next";
import { Centres } from "@/components/admin/centres";

export const metadata: Metadata = { title: "Centres" };

export default function CentresPage() {
  return <Centres />;
}
