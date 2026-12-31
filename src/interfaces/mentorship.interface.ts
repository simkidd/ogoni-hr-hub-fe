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

export interface MentorRequest {
  id: string;
  topic: string;
  message: string | null;
  status: "PENDING" | "ACCEPTED" | "DECLINED" | "ENDED";
  createdAt: string;
  /** Phone and email arrive only after the mentor accepts. */
  mentor: { id: string; name: string; phone?: string; email?: string };
}

export interface MentorRequestInput {
  mentorId: string;
  topic: string;
  message: string;
}
