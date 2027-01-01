import { api } from "@/lib/api-client";
import type {
  MatchingTalent,
  Talent,
  TalentFilter,
  TalentFilterOptions,
  TalentMatchFilter,
} from "@/interfaces/talent.interface";

/** The public directory, for the browser. Public pages use `public-api.ts`. */
export const talentApi = {
  list: ({ occupation, lga, community, availability, ...rest }: TalentFilter) =>
    api.page<Talent>("/talent", {
      ...rest,
      occupation: occupation || undefined,
      lga: lga || undefined,
      community: community || undefined,
      availability: availability || undefined,
    }),
  /** People with skills this employer's open jobs ask for, best match first. Leaves out those who applied. */
  matches: ({ jobId, ...rest }: TalentMatchFilter) =>
    api.page<MatchingTalent>("/talent/matches", {
      ...rest,
      jobId: jobId || undefined,
    }),
  one: (id: string) => api.get<Talent>(`/talent/${id}`),
  filterOptions: () => api.get<TalentFilterOptions>("/talent/filters"),
};
