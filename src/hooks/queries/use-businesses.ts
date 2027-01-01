import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { businessApi } from "@/lib/api/business.api";
import type { BusinessFilter } from "@/interfaces/business.interface";

export const useMyBusinesses = () =>
  useQuery({ queryKey: ["businesses", "mine"], queryFn: businessApi.mine });

export const useBusinesses = (filter: BusinessFilter, enabled = true) =>
  useQuery({
    queryKey: ["businesses", "list", filter],
    queryFn: () => businessApi.list(filter),
    placeholderData: keepPreviousData,
    enabled,
  });

export const useBusinessFilterOptions = () =>
  useQuery({
    queryKey: ["businesses", "options"],
    queryFn: businessApi.filterOptions,
  });
