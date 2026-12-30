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
