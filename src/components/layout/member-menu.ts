import {
  Award,
  Bookmark,
  Briefcase,
  Building2,
  FileUser,
  GraduationCap,
  IdCard,
  Landmark,
  LayoutDashboard,
  ListChecks,
  MessageSquare,
  Search,
  Store,
  UserRound,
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
  drafts,
  newMessages,
}: {
  shortlisted: number;
  /** Funding requests that are not sent yet. */
  drafts: number;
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
    count: shortlisted + drafts,
    phoneBar: true,
  },
  {
    label: "Messages",
    href: `${artisan}/messages`,
    icon: MessageSquare,
    count: newMessages,
    phoneBar: true,
  },
  { label: "Funding", href: `${artisan}/funding`, icon: Landmark },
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

const employer = "/employer";

export const employerMenu = ({
  toReview,
}: {
  toReview: number;
}): MenuItem[] => [
  {
    label: "Dashboard",
    href: employer,
    icon: LayoutDashboard,
    exact: true,
    phoneBar: true,
  },
  {
    label: "Applicants",
    href: `${employer}/applicants`,
    icon: ListChecks,
    count: toReview,
    phoneBar: true,
  },
  { label: "Jobs", href: `${employer}/jobs`, icon: Briefcase, phoneBar: true },
  {
    label: "Find talent",
    href: `${employer}/talent`,
    icon: Search,
    phoneBar: true,
  },
  { label: "Saved", href: `${employer}/saved`, icon: Bookmark },
  { label: "My company", href: `${employer}/company`, icon: Building2 },
];

const diaspora = "/dashboard/diaspora";

export const diasporaMenu = ({
  adviceRequests,
}: {
  adviceRequests: number;
}): MenuItem[] => [
  {
    label: "Dashboard",
    href: diaspora,
    icon: LayoutDashboard,
    exact: true,
    phoneBar: true,
  },
  {
    label: "Mentoring",
    href: `${diaspora}/mentoring`,
    icon: Users,
    count: adviceRequests,
    phoneBar: true,
  },
  {
    label: "Businesses",
    href: `${diaspora}/businesses`,
    icon: Store,
    phoneBar: true,
  },
  {
    label: "Find talent",
    href: `${diaspora}/talent`,
    icon: Search,
    phoneBar: true,
  },
  { label: "Saved", href: `${diaspora}/saved`, icon: Bookmark },
  { label: "My profile", href: `${diaspora}/profile`, icon: UserRound },
];
