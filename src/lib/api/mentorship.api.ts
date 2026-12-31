import { api } from "@/lib/api-client";
import type {
  Mentor,
  MentorRequest,
  MentorRequestInput,
} from "@/interfaces/mentorship.interface";

export const mentorshipApi = {
  mentors: async () =>
    (await api.page<Mentor>("/mentorship/mentors", { limit: 50 })).items,
  /** Requests this person sent. */
  sent: async () =>
    (await api.get<{ sent: MentorRequest[] }>("/mentorship/requests")).sent,
  ask: (input: MentorRequestInput) => api.post("/mentorship/requests", input),
};
