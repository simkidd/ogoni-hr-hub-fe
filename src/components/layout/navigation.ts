// href null = planned: there is no screen for this section yet.
export type NavItem = readonly [string, string | null];
export const navigation: Record<string, NavItem[]> = {
  dia: [
    ["Dashboard", "/dashboard/diaspora"],
    ["Talent", "/talent"],
    ["Businesses", "/businesses"],
  ],
};
