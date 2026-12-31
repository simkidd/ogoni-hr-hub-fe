import { api } from "@/lib/api-client";
import type {
  AdviceRequest,
  Mentor,
  MentorProfile,
  MentorProfileInput,
  MentorRequest,
  MentorRequestInput,
} from "@/interfaces/mentorship.interface";

export const mentorshipApi = {
  mentors: async () =>
    (await api.page<Mentor>("/mentorship/mentors", { limit: 50 })).items,
  requests: () =>
    api.get<{ sent: MentorRequest[]; received: AdviceRequest[] }>(
      "/mentorship/requests",
    ),
  /** Null until this person offers advice. */
  profile: async () =>
    (await api.get<MentorProfile | null>("/mentorship/profile")) ?? null,
  saveProfile: (input: MentorProfileInput) =>
    api.put<MentorProfile>("/mentorship/profile", input),
  /** The mentor accepts or declines. Either side can end it. */
  answer: ({
    id,
    status,
  }: {
    id: string;
    status: "ACCEPTED" | "DECLINED" | "ENDED";
  }) => api.post(`/mentorship/requests/${id}/answer`, { status }),
  ask: (input: MentorRequestInput) => api.post("/mentorship/requests", input),
};
