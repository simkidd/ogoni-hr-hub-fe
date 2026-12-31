import type { Place } from "@/interfaces/location.interface";

export interface Mentor extends Place {
  id: string;
  name: string;
  expertise: string[];
  bio: string | null;
  basedIn: {
    city: string | null;
    country: string;
    profession: string | null;
  } | null;
}

interface Request {
  id: string;
  topic: string;
  message: string | null;
  status: "PENDING" | "ACCEPTED" | "DECLINED" | "ENDED";
  createdAt: string;
}
/** Phone and email arrive only after the mentor accepts. */
interface Person {
  id: string;
  name: string;
  phone?: string;
  email?: string;
}

/** Sent by this person. */
export interface MentorRequest extends Request {
  mentor: Person;
}

/** Sent to this person by someone who wants advice. */
export interface AdviceRequest extends Request {
  mentee: Person;
}

export interface MentorProfile {
  id: string;
  expertise: string[];
  bio: string | null;
  isAcceptingRequests: boolean;
}
export type MentorProfileInput = Omit<MentorProfile, "id">;

export interface MentorRequestInput {
  mentorId: string;
  topic: string;
  message: string;
}
