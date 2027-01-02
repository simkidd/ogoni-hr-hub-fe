export type Role =
  | "ARTISAN"
  | "PROFESSIONAL"
  | "ENTREPRENEUR"
  | "EMPLOYER"
  | "DIASPORA"
  | "REGISTRATION_OFFICER"
  | "VERIFICATION_OFFICER"
  | "FUNDING_REVIEWER"
  | "ADMIN";

/** Staff share the admin dashboard and its login. Each sees only the sections in `lib/access.ts`. */
export const staffLabels: Partial<Record<Role, string>> = {
  ADMIN: "Administrator",
  REGISTRATION_OFFICER: "Registration officer",
  VERIFICATION_OFFICER: "Verification officer",
  FUNDING_REVIEWER: "Funding reviewer",
};
export const memberLabels: Partial<Record<Role, string>> = {
  ARTISAN: "Artisan",
  PROFESSIONAL: "Professional",
  ENTREPRENEUR: "Entrepreneur",
  EMPLOYER: "Employer",
  DIASPORA: "Diaspora",
};
export const isStaff = (roles: Role[]) =>
  roles.some((role) => role in staffLabels);
export const STAFF_LOGIN = "/admin/login";
/** Where the link in a staff invitation leads. */
export const STAFF_JOIN = "/admin/join";
export const STAFF_FORGOT = "/admin/forgot-password";
/** Where the link in a password email leads for staff. */
export const STAFF_RESET = "/admin/reset-password";
/** Under /admin, but open to everyone. */
export const openStaffPages = [
  STAFF_LOGIN,
  STAFF_JOIN,
  STAFF_FORGOT,
  STAFF_RESET,
];
export const loginFor = (roles: Role[]) =>
  isStaff(roles) ? STAFF_LOGIN : "/login";

// First match wins for people with several roles.
const homes: [Role, string][] = [
  ["ADMIN", "/admin"],
  ["REGISTRATION_OFFICER", "/admin/centre"],
  ["VERIFICATION_OFFICER", "/admin/verify"],
  ["FUNDING_REVIEWER", "/admin/applications"],
  ["EMPLOYER", "/employer"],
  ["ENTREPRENEUR", "/dashboard/entrepreneur"],
  ["PROFESSIONAL", "/dashboard/professional"],
  ["ARTISAN", "/dashboard/artisan"],
  ["DIASPORA", "/dashboard/diaspora"],
];

export const homeForRoles = (roles: Role[]) =>
  homes.find(([role]) => roles.includes(role))?.[1] ?? "/";

const haveMessages = [
  "/dashboard/entrepreneur",
  "/dashboard/professional",
  "/dashboard/artisan",
];
/** The messages page, or the dashboard for people without one. */
export const messagesForRoles = (roles: Role[]) => {
  const home = homeForRoles(roles);
  return haveMessages.includes(home) ? `${home}/messages` : home;
};

/** Where a new account goes first. Employers and diaspora members have no onboarding steps yet. */
export const firstStepFor = (role: Role) =>
  role === "ENTREPRENEUR"
    ? "/onboarding/entrepreneur"
    : role === "ARTISAN" || role === "PROFESSIONAL"
      ? "/onboarding/personal"
      : homeForRoles([role]);

/** The `next` path from a login URL, only if it stays on this site. */
export function safeNextPath(
  next: string | null,
  origin: string,
): string | null {
  if (!next?.startsWith("/") || !URL.canParse(next, origin)) return null;
  const url = new URL(next, origin);
  return url.origin === origin && !url.pathname.startsWith("//")
    ? url.pathname + url.search
    : null;
}
