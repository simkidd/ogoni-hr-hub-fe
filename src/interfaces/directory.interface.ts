import type { Business } from "@/interfaces/business.interface";
import type { AccountType, CurrentUser } from "@/interfaces/auth.interface";
import type { Centre, Place } from "@/interfaces/location.interface";
import type { Contact } from "@/interfaces/record.interface";
import type { Verification } from "@/interfaces/verification.interface";
import type { Role } from "@/lib/roles";

/** The rows of the staff lists. An empty filter means all of them. */
export interface Person extends Contact, Place {
  status: CurrentUser["status"];
  role: Role | null;
  occupation: string | null;
  verification: Verification;
  registeredAt: string;
}

export interface PeopleFilter {
  q: string;
  role: Role | "";
  lga: string;
  verification: Verification | "";
  page: number;
  /** Rows on one page. The API takes 50 at most. */
  limit: number;
}

export interface ManagedBusiness extends Business {
  owner: { id: string; fullName: string };
}

export type BusinessFilter = Omit<PeopleFilter, "role">;

export interface ManagedEmployer {
  id: string;
  name: string;
  industry: string;
  location: string;
  verification: Verification;
  contact: { id: string; fullName: string } | null;
  openJobs: number;
}

export type EmployerFilter = Omit<BusinessFilter, "lga">;

export interface RegisterPersonInput {
  centreId: string;
  fullName: string;
  phone: string;
  email: string;
  password: string;
  accountType: AccountType;
  communityId: string;
}

export interface ManagedCentre extends Centre {
  officers: { id: string; fullName: string }[];
  registrations: number;
}

/** A centre the signed-in officer works at. */
export interface MyCentre extends Centre {
  total: number;
  today: number;
  pending: number;
}

export interface Account extends CurrentUser {
  centres: { id: string; name: string }[];
}

export interface AccountFilter {
  group: "STAFF" | "MEMBER";
  role?: Role;
  q: string;
  page: number;
  /** Rows on one page. The API takes 50 at most. */
  limit: number;
}

export type StaffRole = Extract<
  Role,
  "ADMIN" | "REGISTRATION_OFFICER" | "VERIFICATION_OFFICER" | "FUNDING_REVIEWER"
>;

export interface Invitation {
  id: string;
  email: string;
  role: StaffRole;
  centre: { id: string; name: string } | null;
  createdAt: string;
  expiresAt: string;
  acceptedAt: string | null;
  revokedAt: string | null;
}

export interface InviteInput {
  email: string;
  role: StaffRole;
  centreId?: string;
}

export interface SentInvitation {
  email: string;
  /** Only when the email was not sent, so the administrator can pass the link on. */
  token?: string;
}

export interface AcceptInvitationInput {
  token: string;
  fullName: string;
  phone: string;
  password: string;
}
