import { useQuery } from "@tanstack/react-query";
import { profileApi } from "@/lib/api/profile.api";

/** LGAs with their communities. They do not change while someone is using the app. */
export const useLocations = () =>
  useQuery({
    queryKey: ["locations"],
    queryFn: profileApi.locations,
    staleTime: Infinity,
  });
