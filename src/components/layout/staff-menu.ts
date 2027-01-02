import {
  Award,
  Building,
  Building2,
  ChartColumn,
  CircleCheck,
  GraduationCap,
  Landmark,
  LayoutDashboard,
  ListChecks,
  MapPin,
  MessageSquare,
  ScrollText,
  Shield,
  Store,
  Ticket,
  Users,
} from "lucide-react";
import { canOpen } from "@/lib/access";
import type { WaitingWork } from "@/interfaces/report.interface";
import type { Role } from "@/lib/roles";
import type { MenuGroup } from "./sidebar";

export const sum = (counts: Record<string, number> | null | undefined) =>
  Object.values(counts ?? {}).reduce((total, n) => total + n, 0);

/** Applications someone still has to decide on. */
export const openApplications = (waiting?: WaitingWork) => {
  const a = waiting?.applications;
  return a ? a.SUBMITTED + a.UNDER_REVIEW + a.SHORTLISTED : 0;
};

/** The sections these roles can open. */
export function staffMenu(roles: Role[], waiting?: WaitingWork): MenuGroup[] {
  const groups: MenuGroup[] = [
    {
      items: [
        {
          label: "Dashboard",
          href: "/admin",
          icon: LayoutDashboard,
          exact: true,
        },
        { label: "My centre", href: "/admin/centre", icon: MapPin },
      ],
    },
    {
      label: "Needs action",
      items: [
        {
          label: "To verify",
          href: "/admin/verify",
          icon: CircleCheck,
          count: sum(waiting?.verifications),
        },
        {
          label: "Applications",
          href: "/admin/applications",
          icon: ListChecks,
          count: openApplications(waiting),
        },
        {
          label: "Messages",
          href: "/admin/messages",
          icon: MessageSquare,
          count: waiting?.messages ?? 0,
        },
        {
          label: "Summit list",
          href: "/admin/summit",
          icon: Ticket,
          count: waiting?.possibleDuplicates ?? 0,
        },
      ],
    },
    {
      label: "Directory",
      items: [
        { label: "People", href: "/admin/people", icon: Users },
        { label: "Businesses", href: "/admin/businesses", icon: Store },
        { label: "Employers", href: "/admin/employers", icon: Building2 },
      ],
    },
    {
      label: "Programmes",
      items: [
        { label: "Grants", href: "/admin/grants", icon: Landmark },
        {
          label: "Training",
          href: "/admin/training",
          icon: GraduationCap,
          count: waiting?.training ?? 0,
        },
        {
          label: "Scholarships",
          href: "/admin/scholarships",
          icon: Award,
          count: waiting?.scholarships ?? 0,
        },
        { label: "Centres", href: "/admin/centres", icon: Building },
      ],
    },
    {
      label: "Insights",
      items: [
        { label: "Reports", href: "/admin/reports", icon: ChartColumn },
        { label: "Audit log", href: "/admin/audit", icon: ScrollText },
      ],
    },
    {
      label: "Settings",
      items: [{ label: "Users", href: "/admin/roles", icon: Shield }],
    },
  ];
  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter(({ href }) => canOpen(roles, href)),
    }))
    .filter((group) => group.items.length);
}
