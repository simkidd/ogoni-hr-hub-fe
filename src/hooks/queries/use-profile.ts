import { queryOptions, useQuery } from "@tanstack/react-query";
import { profileApi } from "@/lib/api/profile.api";

export const profileQuery = queryOptions({
  queryKey: ["profile"],
  queryFn: profileApi.mine,
});

export const useProfile = () => useQuery(profileQuery);
