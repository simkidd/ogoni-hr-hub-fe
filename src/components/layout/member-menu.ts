import {
  Bookmark,
  GraduationCap,
  House,
  Landmark,
  ListChecks,
  MessageSquare,
  Store,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/lib/roles";

export interface MenuItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const entrepreneur = "/dashboard/entrepreneur";

/** The side menu for each kind of member. Phones show the first five at the bottom and the rest under the initials. */
export const memberMenus = {
  ENTREPRENEUR: [
    { label: "Dashboard", href: entrepreneur, icon: House },
    { label: "Funding", href: `${entrepreneur}/funding`, icon: Landmark },
    {
      label: "Applications",
      href: `${entrepreneur}/applications`,
      icon: ListChecks,
    },
    {
      label: "Training",
      href: `${entrepreneur}/training`,
      icon: GraduationCap,
    },
    {
      label: "Messages",
      href: `${entrepreneur}/messages`,
      icon: MessageSquare,
    },
    { label: "Saved", href: `${entrepreneur}/saved`, icon: Bookmark },
    { label: "My business", href: `${entrepreneur}/business`, icon: Store },
  ],
} satisfies Partial<Record<Role, MenuItem[]>>;

export type MemberKind = keyof typeof memberMenus;
