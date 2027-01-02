import type { Place } from "@/interfaces/location.interface";
import type {
  LastReview,
  Verification,
} from "@/interfaces/verification.interface";

export interface Business extends Place {
  id: string;
  name: string;
  category: string;
  description: string | null;
  products: string[];
  yearsOperating: number | null;
  employeeCount: number | null;
  verification: Verification;
  registeredAt: string;
}

export interface MyBusiness extends Business {
  communityId: string;
  mainChallenge: string | null;
  fundingInterests: string[];
  isPublic: boolean;
  enquiries: number;
  lastReview: LastReview | null;
}

export interface BusinessInput {
  name: string;
  category: string;
  communityId: string;
  description: string;
  products: string[];
  yearsOperating: number | null;
  employeeCount: number | null;
  fundingInterests: string[];
  isPublic: boolean;
}

/** Empty means all of them. */
export interface BusinessFilter {
  q: string;
  category: string;
  lga: string;
  community: string;
  page: number;
  limit: number;
}

export interface BusinessFilterOptions {
  categories: string[];
  /** Only those with a business in the directory. */
  communities: { name: string; lga: string }[];
}
