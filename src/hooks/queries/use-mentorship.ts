import { queryOptions, useQuery } from "@tanstack/react-query";
import { mentorshipApi } from "@/lib/api/mentorship.api";

export const useMentors = () =>
  useQuery({
    queryKey: ["mentorship", "mentors"],
    queryFn: mentorshipApi.mentors,
  });

const requestsQuery = queryOptions({
  queryKey: ["mentorship", "requests"],
  queryFn: mentorshipApi.requests,
});
/** Requests this person sent. */
export const useMentorRequests = () =>
  useQuery({ ...requestsQuery, select: ({ sent }) => sent });
/** Requests from people who want this person's advice. */
export const useAdviceRequests = () =>
  useQuery({ ...requestsQuery, select: ({ received }) => received });

export const useMentorProfile = () =>
  useQuery({
    queryKey: ["mentorship", "profile"],
    queryFn: mentorshipApi.profile,
  });
