import type { Metadata } from "next";
import { MyCentre } from "@/components/admin/my-centre";

export const metadata: Metadata = { title: "My centre" };

export default function MyCentrePage() {
  return <MyCentre />;
}
