import type { Tone } from "@/components/dashboard/parts";
import type { ApplicantStatus, MyJob } from "@/interfaces/job.interface";

/** How far an applicant is, in the words an employer sees. */
export const applicantStatuses: Record<
  ApplicantStatus,
  [label: string, tone: Tone]
> = {
  SUBMITTED: ["To review", "plain"],
  SHORTLISTED: ["Shortlisted", "now"],
  INTERVIEW: ["Interview", "now"],
  HIRED: ["Hired", "done"],
  REJECTED: ["Not selected", "bad"],
};

export const jobStates: Record<MyJob["status"], [label: string, tone: Tone]> = {
  OPEN: ["Open", "good"],
  DRAFT: ["Draft", "now"],
  CLOSED: ["Closed", "plain"],
};

/** How many applicants have this status in all of these jobs. */
export const totalOf = (jobs: MyJob[], status: ApplicantStatus) =>
  jobs.reduce((sum, job) => sum + job.applicationsByStatus[status], 0);

/** The last day has passed, so only a new date opens the job again. */
export const hasEnded = ({ closesAt }: Pick<MyJob, "closesAt">) =>
  !!closesAt && new Date(closesAt) <= new Date();
