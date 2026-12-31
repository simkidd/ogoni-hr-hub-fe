import type { CurrentUser } from "@/interfaces/auth.interface";
import type { Business } from "@/interfaces/business.interface";
import type { DocumentType } from "@/interfaces/document.interface";
import type { Place } from "@/interfaces/location.interface";
import type { MyProfile } from "@/interfaces/profile.interface";
import type { Verification } from "@/interfaces/verification.interface";
import type { Role } from "@/lib/roles";

export interface Contact {
  id: string;
  fullName: string;
  phone: string;
  email: string;
}

export interface RecordDocument {
  id: string;
  type: DocumentType;
  fileName: string;
  status: Verification;
  createdAt: string;
}

/** One check of a record. The newest comes first, and `PENDING` means it is still waiting. */
export interface Check {
  id: string;
  status: Verification;
  note: string | null;
  createdAt: string;
  reviewedAt: string | null;
  reviewedBy: { fullName: string } | null;
}

interface Registered {
  registeredBy: { id: string; fullName: string } | null;
  registeredCentre: { id: string; name: string } | null;
}

/** What staff see of a person, a business or an employer. */
export interface PersonRecord extends Contact, Place, Registered {
  status: CurrentUser["status"];
  role: Role | null;
  occupation: string | null;
  verification: Verification;
  registeredAt: string;
  gender: string | null;
  currentLocation: string | null;
  skills: string[];
  work: Omit<NonNullable<MyProfile["work"]>, "isPublic"> | null;
  documents: RecordDocument[];
  verifications: Check[];
}

export interface BusinessRecord extends Business, Registered {
  mainChallenge: string | null;
  contact: Contact;
  documents: RecordDocument[];
  verifications: Check[];
}

export interface EmployerRecord {
  id: string;
  name: string;
  industry: string;
  location: string;
  description: string | null;
  createdAt: string;
  verification: Verification;
  contact: Contact | null;
  verifications: Check[];
}
