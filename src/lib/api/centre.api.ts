import { api } from "@/lib/api-client";
import type { ManagedCentre, MyCentre } from "@/interfaces/directory.interface";
import type { Centre } from "@/interfaces/location.interface";

type Officer = { centreId: string; userId: string };

export const centreApi = {
  all: () => api.get<Centre[]>("/centres"),
  mine: () => api.get<MyCentre[]>("/centres/mine"),
  manage: () => api.get<ManagedCentre[]>("/centres/manage"),
  create: (input: {
    name: string;
    communityId: string;
    status: Centre["status"];
  }) => api.post("/centres", input),
  update: ({ id, ...input }: Pick<Centre, "id" | "name" | "status">) =>
    api.patch(`/centres/${id}`, input),
  addOfficer: ({ centreId, userId }: Officer) =>
    api.put(`/centres/${centreId}/officers/${userId}`, {}),
  removeOfficer: ({ centreId, userId }: Officer) =>
    api.delete(`/centres/${centreId}/officers/${userId}`),
};
