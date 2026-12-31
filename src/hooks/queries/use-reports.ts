import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { reportApi } from "@/lib/api/report.api";
import type { Role } from "@/lib/roles";
import type { AuditFilter, ReportFilter } from "@/interfaces/report.interface";
import { useCurrentUser } from "./use-current-user";

const doesChecks: Role[] = [
  "ADMIN",
  "VERIFICATION_OFFICER",
  "FUNDING_REVIEWER",
];

/** Loads nothing for staff who have no waiting lists. */
export function useWaitingWork() {
  const { data: user } = useCurrentUser();
  return useQuery({
    queryKey: ["waiting-work"],
    queryFn: reportApi.waiting,
    enabled: !!user?.roles.some((role) => doesChecks.includes(role)),
  });
}

/** Without a filter: all time and all areas. */
export const useReportSummary = (filter?: ReportFilter) =>
  useQuery({
    queryKey: ["report-summary", filter],
    queryFn: () => reportApi.summary(filter),
    placeholderData: keepPreviousData,
  });

export const useActivity = () =>
  useQuery({
    queryKey: ["activity", "latest"],
    queryFn: () => reportApi.activity({ limit: 50 }),
  });

export const useAuditLog = (filter: AuditFilter) =>
  useQuery({
    queryKey: ["activity", filter],
    queryFn: () => reportApi.activity(filter),
    placeholderData: keepPreviousData,
  });
