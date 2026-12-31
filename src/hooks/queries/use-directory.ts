import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { directoryApi } from "@/lib/api/directory.api";
import type {
  AccountFilter,
  BusinessFilter,
  EmployerFilter,
  PeopleFilter,
} from "@/interfaces/directory.interface";

export const usePeople = (filter: PeopleFilter) =>
  useQuery({
    queryKey: ["people", filter],
    queryFn: () => directoryApi.people(filter),
    placeholderData: keepPreviousData,
  });

export const useManagedBusinesses = (filter: BusinessFilter) =>
  useQuery({
    queryKey: ["businesses", "managed", filter],
    queryFn: () => directoryApi.businesses(filter),
    placeholderData: keepPreviousData,
  });

export const useEmployers = (filter: EmployerFilter) =>
  useQuery({
    queryKey: ["employers", filter],
    queryFn: () => directoryApi.employers(filter),
    placeholderData: keepPreviousData,
  });

export const useAccounts = (filter: AccountFilter) =>
  useQuery({
    queryKey: ["accounts", filter],
    queryFn: () => directoryApi.accounts(filter),
    placeholderData: keepPreviousData,
  });
