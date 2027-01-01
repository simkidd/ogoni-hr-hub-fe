import type { Metadata } from "next";
import { FindBusinesses } from "@/components/diaspora/find-businesses";

export const metadata: Metadata = { title: "Businesses" };

export default function BusinessesPage() {
  return <FindBusinesses />;
}
