"use client";
import { Select } from "@/components/ui/field";
import { useLocations } from "@/hooks/queries/use-locations";
import type { ComponentProps } from "react";

/** Communities grouped by LGA. Show it only after `useLocations` has data, so a saved choice can be selected. */
export function CommunitySelect(
  props: Omit<ComponentProps<typeof Select>, "children">,
) {
  const { data } = useLocations();
  return (
    <Select {...props}>
      <option value="">Choose a community</option>
      {data?.map((lga) => (
        <optgroup key={lga.id} label={lga.name}>
          {lga.communities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </optgroup>
      ))}
    </Select>
  );
}
