import { api } from "@/lib/api-client";
import type {
  AcceptInvitationInput,
  Invitation,
  InviteInput,
} from "@/interfaces/directory.interface";

export const invitationApi = {
  list: () => api.get<Invitation[]>("/staff-invitations"),
  /** The token is only ever sent back here. */
  invite: (input: InviteInput) =>
    api.post<{ email: string; token: string }>("/staff-invitations", input),
  cancel: (id: string) => api.delete(`/staff-invitations/${id}`),
  accept: (input: AcceptInvitationInput) =>
    api.post("/staff-invitations/accept", input),
};
