import { api } from "@/lib/api-client";
import type {
  ApplicationDetails,
  ApplicationFilter,
  ApplicationRecord,
  DecisionInput,
  DraftInput,
  FundingApplication,
  FundingProgramme,
  ManagedProgramme,
  ProgrammeInput,
  SentApplication,
} from "@/interfaces/funding.interface";

export const fundingApi = {
  openProgrammes: async () =>
    (
      await api.page<FundingProgramme>("/funding/programmes", {
        status: "OPEN",
        limit: 50,
      })
    ).items,
  programme: (id: string) =>
    api.get<FundingProgramme>(`/funding/programmes/${id}`),
  myApplications: () =>
    api.get<FundingApplication[]>("/funding/applications/mine"),
  myApplication: (id: string) =>
    api.get<ApplicationRecord>(`/funding/applications/${id}`),
  start: (input: { programmeId: string; businessId: string }) =>
    api.post<ApplicationRecord>("/funding/applications", input),
  saveDraft: ({ id, ...input }: DraftInput) =>
    api.patch<ApplicationRecord>(`/funding/applications/${id}`, input),
  send: (id: string) =>
    api.post<ApplicationRecord>(`/funding/applications/${id}/submit`, {}),
  deleteDraft: (id: string) => api.delete(`/funding/applications/${id}`),
  managedProgrammes: () =>
    api.get<ManagedProgramme[]>("/funding/programmes/manage"),
  saveProgramme: ({ id, ...input }: ProgrammeInput) =>
    id
      ? api.put(`/funding/programmes/${id}`, input)
      : api.post("/funding/programmes", input),
  applications: ({ status, programmeId, ...rest }: ApplicationFilter) =>
    api.page<SentApplication>("/funding/applications", {
      ...rest,
      status: status || undefined,
      programmeId: programmeId || undefined,
    }),
  application: (id: string) =>
    api.get<ApplicationDetails>(`/funding/applications/${id}`),
  decide: ({ id, ...input }: DecisionInput) =>
    api.post<ApplicationDetails>(`/funding/applications/${id}/decision`, input),
};
