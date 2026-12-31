import {
  Bookmark,
  GraduationCap,
  Landmark,
  LayoutDashboard,
  ListChecks,
  MessageSquare,
  Store,
} from "lucide-react";
import type { MenuItem } from "./sidebar";

const entrepreneur = "/dashboard/entrepreneur";

/** Phones show the items with `phoneBar` at the bottom and the rest under the initials. */
export const entrepreneurMenu = ({
  drafts,
  newMessages,
}: {
  drafts: number;
  newMessages: number;
}): MenuItem[] => [
  {
    label: "Dashboard",
    href: entrepreneur,
    icon: LayoutDashboard,
    exact: true,
    phoneBar: true,
  },
  {
    label: "Funding",
    href: `${entrepreneur}/funding`,
    icon: Landmark,
    phoneBar: true,
  },
  {
    label: "Applications",
    href: `${entrepreneur}/applications`,
    icon: ListChecks,
    count: drafts,
    phoneBar: true,
  },
  {
    label: "Messages",
    href: `${entrepreneur}/messages`,
    icon: MessageSquare,
    count: newMessages,
    phoneBar: true,
  },
  {
    label: "Training",
    href: `${entrepreneur}/training`,
    icon: GraduationCap,
  },
  { label: "Saved", href: `${entrepreneur}/saved`, icon: Bookmark },
  {
    label: "My business",
    href: `${entrepreneur}/business`,
    icon: Store,
    phoneBar: true,
  },
];
