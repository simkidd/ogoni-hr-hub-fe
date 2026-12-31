import { api } from "@/lib/api-client";
import type {
  Activity,
  AuditFilter,
  ReportFilter,
  ReportSummary,
  WaitingWork,
} from "@/interfaces/report.interface";

export const reportApi = {
  waiting: () => api.get<WaitingWork>("/reports/waiting"),
  summary: (filter?: ReportFilter) =>
    api.get<ReportSummary>("/reports/summary", filter),
  activity: (filter: Partial<AuditFilter>) =>
    api.page<Activity>("/audit", filter),
};
