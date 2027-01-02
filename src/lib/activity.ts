/** Entries from the audit log in plain words. The person's name goes in front. */
const activities: Record<string, string> = {
  "person.register": "registered a person",
  "person.verified": "verified a person",
  "person.changes_requested": "asked a person for changes",
  "person.rejected": "rejected a person",
  "business.register": "registered a business",
  "business.verified": "verified a business",
  "business.changes_requested": "asked a business for changes",
  "business.rejected": "rejected a business",
  "employer.verified": "verified an employer",
  "employer.changes_requested": "asked an employer for changes",
  "employer.rejected": "rejected an employer",
  "document.verified": "approved a document",
  "document.changes_requested": "asked for a new document",
  "document.rejected": "rejected a document",
  "funding.submitted": "applied for funding",
  "funding.under_review": "started a funding review",
  "funding.shortlisted": "shortlisted a funding application",
  "funding.approved": "approved funding",
  "funding.rejected": "turned down a funding application",
  "funding.add_programme": "added a funding programme",
  "funding.update_programme": "changed a funding programme",
  "training.add": "added a course",
  "training.update": "changed a course",
  "training.shortlisted": "shortlisted a course applicant",
  "training.accepted": "accepted a course applicant",
  "training.rejected": "turned down a course applicant",
  "scholarship.add": "added a scholarship",
  "scholarship.update": "changed a scholarship",
  "scholarship.shortlisted": "shortlisted a scholarship applicant",
  "scholarship.accepted": "accepted a scholarship applicant",
  "scholarship.rejected": "turned down a scholarship applicant",
  "centre.create": "added a centre",
  "centre.update": "changed a centre",
  "centre.assign_officer": "gave a centre an officer",
  "centre.remove_officer": "removed an officer from a centre",
  "staff.invite": "invited a staff member",
  "staff.cancel_invitation": "cancelled a staff invitation",
  "staff.accept_invitation": "joined the staff",
  "summit.import": "imported a summit list",
  "user.suspended": "suspended an account",
  "user.active": "restored an account",
  "profile.phone_change": "changed their phone number",
};

/** Null for entries that are not news on the home page, such as sign-ins. They are still in the audit log. */
export const describeActivity = (action: string) => activities[action] ?? null;

/** Entries that show only in the audit log. */
const quiet: Record<string, string> = {
  "auth.login": "logged in",
  "auth.staff_login": "logged in as staff",
  "auth.register": "created an account",
  "auth.reset_password": "set a new password",
  "document.view": "opened a document",
  "summit.merge": "merged a summit record",
  "summit.keep_both": "kept two summit records apart",
};

/** Always has a text, also for new kinds of entries. */
export const describeAnyActivity = (action: string) =>
  activities[action] ?? quiet[action] ?? action.replace(/[._]/g, " ");

/** The first part of an action, for the filter of the audit log. */
export const activityKinds: [value: string, label: string][] = [
  ["auth", "Logins and new accounts"],
  ["person", "People"],
  ["business", "Businesses"],
  ["employer", "Employers"],
  ["document", "Documents"],
  ["funding", "Funding"],
  ["training", "Training"],
  ["scholarship", "Scholarships"],
  ["centre", "Centres"],
  ["summit", "Summit list"],
  ["staff", "Staff invitations"],
  ["user", "Suspended accounts"],
];
