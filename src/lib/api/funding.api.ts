import { api } from "@/lib/api-client";
import type {
  ApplicationDetails,
  ApplicationFilter,
  DecisionInput,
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
  myApplications: () =>
    api.get<FundingApplication[]>("/funding/applications/mine"),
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
