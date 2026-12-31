import { STAFF_JOIN, STAFF_LOGIN, type Role } from "./roles";

/**
 * Who can open which signed-in pages. `proxy.ts` enforces it and the staff menu is built from it.
 * The first matching path decides, so put longer paths first. Pages missing from this list are refused.
 * This controls pages only. The API must check every request for data.
 */
const rules: [path: string, roles: Role[] | "ANY"][] = [
  ["/admin/centre", ["REGISTRATION_OFFICER"]],
  ["/admin/verify", ["ADMIN", "VERIFICATION_OFFICER"]],
  ["/admin/people", ["ADMIN", "REGISTRATION_OFFICER", "VERIFICATION_OFFICER"]],
  [
    "/admin/businesses",
    ["ADMIN", "REGISTRATION_OFFICER", "VERIFICATION_OFFICER"],
  ],
  ["/admin/grants", ["ADMIN", "FUNDING_REVIEWER"]],
  ["/admin/applications", ["ADMIN", "FUNDING_REVIEWER"]],
  ["/admin", ["ADMIN"]],
  ["/employer", ["EMPLOYER"]],
  ["/dashboard/artisan", ["ARTISAN"]],
  ["/dashboard/professional", ["PROFESSIONAL"]],
  ["/dashboard/entrepreneur", ["ENTREPRENEUR"]],
  ["/dashboard/diaspora", ["DIASPORA"]],
  ["/applications/new", ["ENTREPRENEUR"]],
  ["/applications/tracking", ["ARTISAN", "PROFESSIONAL", "ENTREPRENEUR"]],
  ["/onboarding", "ANY"],
];

const ruleFor = (path: string) =>
  rules.find(([prefix]) => path === prefix || path.startsWith(`${prefix}/`));

/** The staff login and invitations are under /admin but are open to everyone. */
export const needsSignIn = (path: string) =>
  path !== STAFF_LOGIN && path !== STAFF_JOIN && !!ruleFor(path);

export function canOpen(roles: Role[], path: string): boolean {
  const allowed = ruleFor(path)?.[1];
  return allowed === "ANY" || !!allowed?.some((role) => roles.includes(role));
}

/** Who can register people and businesses for others. */
export const canRegister = (roles: Role[]) =>
  roles.includes("ADMIN") || roles.includes("REGISTRATION_OFFICER");
