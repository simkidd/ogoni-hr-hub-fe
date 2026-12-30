import type { Place } from "@/interfaces/location.interface";
import type { Verification } from "@/interfaces/verification.interface";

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
