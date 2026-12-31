import { api } from "@/lib/api-client";
import type {
  BusinessRecord,
  EmployerRecord,
  PersonRecord,
} from "@/interfaces/record.interface";

/** Full records for staff. */
export const recordApi = {
  person: (id: string) => api.get<PersonRecord>(`/people/${id}`),
  business: (id: string) => api.get<BusinessRecord>(`/businesses/manage/${id}`),
  employer: (id: string) => api.get<EmployerRecord>(`/employers/${id}`),
  /** The link works for five minutes. */
  documentLink: (id: string) =>
    api.get<{ url: string }>(`/documents/${id}/link`),
};
