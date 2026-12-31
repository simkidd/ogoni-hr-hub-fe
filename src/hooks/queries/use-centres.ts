import { useQuery } from "@tanstack/react-query";
import { centreApi } from "@/lib/api/centre.api";
import type { Centre } from "@/interfaces/location.interface";
import { useCurrentUser } from "./use-current-user";

export const useMyCentres = () =>
  useQuery({ queryKey: ["centres", "mine"], queryFn: centreApi.mine });

export const useManagedCentres = () =>
  useQuery({ queryKey: ["centres", "managed"], queryFn: centreApi.manage });

/** Where the signed-in person may register others: admins anywhere, officers at their own centres. */
export function useRegistrationCentres() {
  const admin = !!useCurrentUser().data?.roles.includes("ADMIN");
  return useQuery<Centre[]>({
    queryKey: ["centres", admin ? "all" : "mine"],
    queryFn: admin ? centreApi.all : centreApi.mine,
  });
}
