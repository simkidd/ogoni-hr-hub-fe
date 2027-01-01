import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { talentApi } from "@/lib/api/talent.api";
import type {
  TalentFilter,
  TalentMatchFilter,
} from "@/interfaces/talent.interface";

export const useTalent = (filter: TalentFilter, enabled = true) =>
  useQuery({
    queryKey: ["talent", "list", filter],
    queryFn: () => talentApi.list(filter),
    placeholderData: keepPreviousData,
    enabled,
  });

export const useMatchingTalent = (filter: TalentMatchFilter, enabled = true) =>
  useQuery({
    queryKey: ["talent", "matches", filter],
    queryFn: () => talentApi.matches(filter),
    placeholderData: keepPreviousData,
    enabled,
  });

/** Nothing loads until there is an id. */
export const useTalentProfile = (id: string | null) =>
  useQuery({
    queryKey: ["talent", "one", id],
    queryFn: () => talentApi.one(id!),
    enabled: !!id,
  });

export const useTalentFilterOptions = () =>
  useQuery({
    queryKey: ["talent", "options"],
    queryFn: talentApi.filterOptions,
  });
