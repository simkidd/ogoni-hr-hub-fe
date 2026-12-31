import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { summitApi } from "@/lib/api/summit.api";
import type { SummitFilter } from "@/interfaces/summit.interface";

export const useSummitRecords = (filter: SummitFilter) =>
  useQuery({
    queryKey: ["summit", "records", filter],
    queryFn: () => summitApi.records(filter),
    placeholderData: keepPreviousData,
  });

export const useSummitSummary = () =>
  useQuery({ queryKey: ["summit", "summary"], queryFn: summitApi.summary });
