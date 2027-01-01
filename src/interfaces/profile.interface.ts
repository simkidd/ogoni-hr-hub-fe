import type { JobType } from "@/interfaces/job.interface";
import type { Place } from "@/interfaces/location.interface";
import type { Availability } from "@/interfaces/talent.interface";
import type { Verification } from "@/interfaces/verification.interface";

/** The signed-in person's own profile. */
export interface MyProfile extends Place {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  gender: string | null;
  currentLocation: string | null;
  communityId: string | null;
  verification: Verification;
  lastReview: {
    status: Verification;
    note: string | null;
    reviewedAt: string;
  } | null;
  skills: string[];
  work: {
    occupation: string;
    yearsExperience: number | null;
    education: string | null;
    certification: string | null;
    workHistory: string | null;
    bio: string | null;
    employmentPreference: JobType | null;
    availability: Availability;
    isPublic: boolean;
  } | null;
  /** For people who live away from Ogoniland. */
  diaspora: DiasporaInput | null;
  /** Percent. */
  completion: number;
}

/** Only what is sent changes. */
export interface PersonalInput {
  communityId?: string;
  phone?: string;
  gender?: string;
  currentLocation?: string;
}

export interface WorkInput {
  occupation: string;
  skills: string[];
  yearsExperience: number | null;
  education: string;
  certification: string;
  workHistory: string;
  bio: string;
  employmentPreference: JobType | null;
  availability: Availability;
  isPublic: boolean;
}

export interface DiasporaInput {
  country: string;
  city: string | null;
  profession: string | null;
  organisation: string | null;
  bio: string | null;
  interests: string[];
}
