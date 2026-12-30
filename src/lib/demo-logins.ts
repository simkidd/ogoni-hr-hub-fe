export interface DemoLogins {
  password: string;
  accounts: { label: string; email: string }[];
}

const members = [
  { label: "Artisan", email: "barile.nwinee@example.com" },
  { label: "Professional", email: "ledee.kpugita@example.com" },
  { label: "Entrepreneur", email: "sira.lekia@example.com" },
  { label: "Employer", email: "comfort.bagia@example.com" },
  { label: "Diaspora", email: "dorathy.mbari@example.com" },
];
const staff = [
  { label: "Admin", email: "naomi.teela@example.com" },
  { label: "Registration officer", email: "tanee.bari@example.com" },
  { label: "Verification officer", email: "samuel.kote@example.com" },
  { label: "Funding reviewer", email: "ruth.beete@example.com" },
];

/**
 * Server only. The accounts made by the backend's demo seed, shown when SHOW_DEMO_LOGINS is "true".
 * Whoever can open the login page then gets the password, for the admin account too.
 */
export function demoLogins(forStaff: boolean): DemoLogins | undefined {
  const password = process.env.DEMO_PASSWORD || "kBMLk5Lm0pFf";
  if (process.env.SHOW_DEMO_LOGINS !== "true" || !password) return undefined;
  return { password, accounts: forStaff ? staff : members };
}
