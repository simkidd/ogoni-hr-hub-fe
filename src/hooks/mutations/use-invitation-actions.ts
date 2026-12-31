import { useMutation } from "@tanstack/react-query";
import { invitationApi } from "@/lib/api/invitation.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

export const useInviteStaff = () =>
  useRefreshingMutation(invitationApi.invite, "invitations", "activity");
export const useCancelInvitation = () =>
  useRefreshingMutation(invitationApi.cancel, "invitations", "activity");
export const useAcceptInvitation = () =>
  useMutation({ mutationFn: invitationApi.accept });
