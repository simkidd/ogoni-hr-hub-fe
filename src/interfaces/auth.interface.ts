import type { Role } from "@/lib/roles";

/** The kinds of account people can register themselves. */
export type AccountType = Extract<
  Role,
  "ARTISAN" | "PROFESSIONAL" | "ENTREPRENEUR" | "EMPLOYER" | "DIASPORA"
>;

export interface RegisterInput {
  fullName: string;
  phone: string;
  email: string;
  password: string;
  accountType: AccountType;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface ResetPasswordInput {
  /** From the link in the email. */
  token: string;
  password: string;
}

export interface AuthResult {
  accessToken: string;
}

export interface CurrentUser {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  status: "ACTIVE" | "SUSPENDED";
  createdAt: string;
  roles: Role[];
}
