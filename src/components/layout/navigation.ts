import { canOpen } from '@/lib/access';
import type { Role } from '@/lib/roles';

// href null = planned: there is no screen for this section yet.
export type NavItem = readonly [string, string | null];
export const navigation: Record<string, NavItem[]> = {
  art: [['Dashboard', '/dashboard/artisan'], ['Jobs', '/jobs'], ['Contracts', null], ['Applications', '/applications/tracking']],
  pro: [['Dashboard', '/dashboard/professional'], ['My CV', '/onboarding/professional'], ['Jobs', '/jobs'], ['Applications', '/applications/tracking']],
  ent: [['Dashboard', '/dashboard/entrepreneur'], ['Business profile', '/dashboard/entrepreneur/business'], ['Funding', '/funding'], ['Apply', '/applications/new/applicant'], ['Tracking', '/applications/tracking']],
  emp: [['Dashboard', '/employer'], ['Find talent', '/employer/search'], ['Candidate', '/employer/candidate']],
  dia: [['Dashboard', '/dashboard/diaspora'], ['Talent', '/talent'], ['Businesses', '/businesses']],
};

const staffSections: NavItem[] = [['Overview', '/admin'], ['My centre', '/admin/centre'], ['To verify', '/admin/verify'], ['People database', '/admin/people'], ['Artisans and skilled', null], ['Professionals', null], ['Entrepreneurs', null], ['Businesses', '/admin/businesses'], ['Employers', '/admin/employers'], ['Jobs and contracts', null], ['Grants and funding', '/admin/grants'], ['Applications', '/admin/applications'], ['Summit registrations', '/admin/summit'], ['Community centres', '/admin/centres'], ['Reports', '/admin/reports'], ['User management', '/admin/roles'], ['Audit logs', '/admin/audit']];

/** The staff sections these roles can open. Admins see all of them, with planned ones, and use Community centres in place of My centre. */
export const staffNavigation = (roles: Role[]) =>
  roles.includes('ADMIN')
    ? staffSections.filter(([, href]) => href !== '/admin/centre')
    : staffSections.filter(([, href]) => href && canOpen(roles, href));
