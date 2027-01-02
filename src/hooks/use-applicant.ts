import { useCurrentUser } from "@/hooks/queries/use-current-user";

/** Entrepreneurs apply for funding for a business, and artisans for their trade. Both are kept as businesses. */
export function useApplicant() {
  const roles = useCurrentUser().data?.roles ?? [];
  return roles.includes("ARTISAN") && !roles.includes("ENTREPRENEUR")
    ? ({ base: "/dashboard/artisan", noun: "trade" } as const)
    : ({ base: "/dashboard/entrepreneur", noun: "business" } as const);
}
