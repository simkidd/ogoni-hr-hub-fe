import { useQuery } from "@tanstack/react-query";
import { businessApi } from "@/lib/api/business.api";

export const useMyBusinesses = () =>
  useQuery({ queryKey: ["businesses", "mine"], queryFn: businessApi.mine });
