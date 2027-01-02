import type { Metadata } from "next";
import { HubMessages } from "@/components/admin/hub-messages";

export const metadata: Metadata = { title: "Messages" };

export default function MessagesPage() {
  return <HubMessages />;
}
