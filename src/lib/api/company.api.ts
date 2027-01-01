import { api } from "@/lib/api-client";
import type { Company, CompanyInput } from "@/interfaces/company.interface";

export const companyApi = {
  /** Null until the company has been added. */
  mine: () => api.get<Company | null>("/employers/mine"),
  /** Adds it the first time, then changes it. */
  save: (input: CompanyInput) => api.put<Company>("/employers/mine", input),
};
