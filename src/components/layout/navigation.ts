// href null = planned: there is no screen for this section yet.
export type NavItem = readonly [string, string | null];
export const navigation: Record<string, NavItem[]> = {
  art: [['Dashboard', '/dashboard/artisan'], ['Jobs', '/jobs'], ['Contracts', null], ['Applications', '/applications/tracking']],
  pro: [['Dashboard', '/dashboard/professional'], ['My CV', '/onboarding/professional'], ['Jobs', '/jobs'], ['Applications', '/applications/tracking']],
  emp: [['Dashboard', '/employer'], ['Find talent', '/employer/search'], ['Candidate', '/employer/candidate']],
  dia: [['Dashboard', '/dashboard/diaspora'], ['Talent', '/talent'], ['Businesses', '/businesses']],
};
