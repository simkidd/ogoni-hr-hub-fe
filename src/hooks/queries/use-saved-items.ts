import { useQuery } from "@tanstack/react-query";
import { savedItemApi } from "@/lib/api/saved-item.api";

export const useSavedItems = () =>
  useQuery({
    queryKey: ["saved-items"],
    queryFn: savedItemApi.list,
    staleTime: 0, // people save things on the public pages
  });
