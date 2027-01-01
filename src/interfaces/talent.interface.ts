import type { Place } from "@/interfaces/location.interface";
import type { Verification } from "@/interfaces/verification.interface";

export type Availability = "AVAILABLE" | "BUSY" | "OPEN_TO_OFFERS";

/** A public talent profile. The API shortens the name and never sends contact details. */
export interface Talent extends Place {
  id: string;
  name: string;
  occupation: string;
  skills: string[];
  yearsExperience: number | null;
  education: string | null;
  certification: string | null;
  bio: string | null;
  availability: Availability;
  verification: Verification;
}

/** Someone with skills that an employer's open jobs ask for. */
export interface MatchingTalent extends Talent {
  matchingSkills: string[];
}

/** Empty means all of them. */
export interface TalentFilter {
  q: string;
  occupation: string;
  lga: string;
  community?: string;
  availability: Availability | "";
  page: number;
  limit: number;
}

export interface TalentMatchFilter {
  jobId: string;
  page: number;
  limit: number;
}

export interface TalentFilterOptions {
  occupations: string[];
  lgas: string[];
  /** Only those with someone in the directory. */
  communities: { name: string; lga: string }[];
}
