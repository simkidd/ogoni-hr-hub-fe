import { api } from "@/lib/api-client";
import type {
  FundingApplication,
  FundingProgramme,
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
};
