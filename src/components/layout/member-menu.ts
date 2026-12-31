import {
  Award,
  Bookmark,
  Briefcase,
  FileUser,
  GraduationCap,
  IdCard,
  Landmark,
  LayoutDashboard,
  ListChecks,
  MessageSquare,
  Store,
  Users,
} from "lucide-react";
import type { MenuItem } from "./sidebar";

const entrepreneur = "/dashboard/entrepreneur";

/** Phones show the items with `phoneBar` at the bottom and the rest under "More". */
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
  },
];

const artisan = "/dashboard/artisan";

export const artisanMenu = ({
  shortlisted,
  newMessages,
}: {
  shortlisted: number;
  newMessages: number;
}): MenuItem[] => [
  {
    label: "Dashboard",
    href: artisan,
    icon: LayoutDashboard,
    exact: true,
    phoneBar: true,
  },
  { label: "Jobs", href: `${artisan}/jobs`, icon: Briefcase, phoneBar: true },
  {
    label: "Applications",
    href: `${artisan}/applications`,
    icon: ListChecks,
    count: shortlisted,
    phoneBar: true,
  },
  {
    label: "Messages",
    href: `${artisan}/messages`,
    icon: MessageSquare,
    count: newMessages,
    phoneBar: true,
  },
  { label: "Training", href: `${artisan}/training`, icon: GraduationCap },
  { label: "Scholarships", href: `${artisan}/scholarships`, icon: Award },
  { label: "Saved", href: `${artisan}/saved`, icon: Bookmark },
  {
    label: "Work card",
    href: `${artisan}/card`,
    icon: IdCard,
  },
];

const professional = "/dashboard/professional";

export const professionalMenu = ({
  shortlisted,
  newMessages,
  adviceRequests,
}: {
  shortlisted: number;
  newMessages: number;
  adviceRequests: number;
}): MenuItem[] => [
  {
    label: "Dashboard",
    href: professional,
    icon: LayoutDashboard,
    exact: true,
    phoneBar: true,
  },
  {
    label: "Jobs",
    href: `${professional}/jobs`,
    icon: Briefcase,
    phoneBar: true,
  },
  {
    label: "Applications",
    href: `${professional}/applications`,
    icon: ListChecks,
    count: shortlisted,
    phoneBar: true,
  },
  {
    label: "Messages",
    href: `${professional}/messages`,
    icon: MessageSquare,
    count: newMessages,
    phoneBar: true,
  },
  {
    label: "Mentors",
    href: `${professional}/mentors`,
    icon: Users,
    count: adviceRequests,
  },
  { label: "Training", href: `${professional}/training`, icon: GraduationCap },
  { label: "Scholarships", href: `${professional}/scholarships`, icon: Award },
  { label: "Saved", href: `${professional}/saved`, icon: Bookmark },
  {
    label: "My CV",
    href: `${professional}/cv`,
    icon: FileUser,
  },
];
