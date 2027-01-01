import type { Metadata } from "next";
import { DiasporaProfile } from "@/components/diaspora/my-profile";

export const metadata: Metadata = { title: "My profile" };

export default function ProfilePage() {
  return <DiasporaProfile />;
}
