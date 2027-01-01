import { useQuery } from "@tanstack/react-query";
import { companyApi } from "@/lib/api/company.api";

export const useCompany = () =>
  useQuery({ queryKey: ["company"], queryFn: companyApi.mine });
