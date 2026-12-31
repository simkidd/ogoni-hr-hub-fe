import { useQuery } from "@tanstack/react-query";
import { mentorshipApi } from "@/lib/api/mentorship.api";

export const useMentors = () =>
  useQuery({
    queryKey: ["mentorship", "mentors"],
    queryFn: mentorshipApi.mentors,
  });

export const useMentorRequests = () =>
  useQuery({ queryKey: ["mentorship", "sent"], queryFn: mentorshipApi.sent });
