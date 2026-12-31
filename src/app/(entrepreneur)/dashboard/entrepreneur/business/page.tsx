import type { Metadata } from "next";
import { MyBusinesses } from "@/components/dashboard/my-businesses";

export const metadata: Metadata = { title: "My business" };

export default function MyBusinessesPage() {
  return <MyBusinesses />;
}
