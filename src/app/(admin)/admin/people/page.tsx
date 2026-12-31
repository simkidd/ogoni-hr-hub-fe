import type { Metadata } from "next";
import { PeoplePage } from "@/components/admin/people-list";

export const metadata: Metadata = { title: "People" };

export default function Page() {
  return <PeoplePage />;
}
