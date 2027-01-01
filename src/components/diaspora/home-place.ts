import type { MyProfile } from "@/interfaces/profile.interface";

/** How far to look around the home community. Empty is the community itself. */
export type Near = "" | "lga" | "all";

/** The name to show, and the filter for businesses and people there. */
export function placeFor(
  { community, lga }: Pick<MyProfile, "community" | "lga">,
  near: Near,
) {
  if (near === "" && community)
    return { name: community, community, lga: lga ?? "" };
  if (near !== "all" && lga) return { name: lga, community: "", lga };
  return { name: "Ogoni", community: "", lga: "" };
}

/** The same place, in the address of a list. */
export const placeQuery = ({
  community,
  lga,
}: {
  community: string;
  lga: string;
}) => {
  const query = new URLSearchParams();
  if (lga) query.set("lga", lga);
  if (community) query.set("community", community);
  return query.size ? `?${query}` : "";
};
