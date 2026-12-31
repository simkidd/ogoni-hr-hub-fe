import { useQuery } from "@tanstack/react-query";
import { invitationApi } from "@/lib/api/invitation.api";

export const useInvitations = () =>
  useQuery({ queryKey: ["invitations"], queryFn: invitationApi.list });
