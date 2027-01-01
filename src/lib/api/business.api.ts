import { api } from "@/lib/api-client";
import type {
  Business,
  BusinessFilter,
  BusinessFilterOptions,
  BusinessInput,
  MyBusiness,
} from "@/interfaces/business.interface";

export const businessApi = {
  /** The public directory, for the browser. Public pages use `public-api.ts`. */
  list: ({ category, lga, community, ...rest }: BusinessFilter) =>
    api.page<Business>("/businesses", {
      ...rest,
      category: category || undefined,
      lga: lga || undefined,
      community: community || undefined,
    }),
  filterOptions: () => api.get<BusinessFilterOptions>("/businesses/filters"),
  mine: () => api.get<MyBusiness[]>("/businesses/mine"),
  update: ({ id, ...input }: BusinessInput & { id: string }) =>
    api.patch<MyBusiness>(`/businesses/${id}`, input),
  create: (input: BusinessInput) => api.post<MyBusiness>("/businesses", input),
};
