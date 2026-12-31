import { Tag, type Tone } from "@/components/dashboard/parts";
import type { ManagedProgramme } from "@/interfaces/funding.interface";
import type { Centre } from "@/interfaces/location.interface";
import type { SummitStatus } from "@/interfaces/summit.interface";
import type { Verification } from "@/interfaces/verification.interface";

type Look = [label: string, tone: Tone];

export const verifications: Record<Verification, Look> = {
  VERIFIED: ["Verified", "good"],
  PENDING: ["Waiting", "now"],
  CHANGES_REQUESTED: ["Changes asked for", "plain"],
  REJECTED: ["Rejected", "bad"],
};
export const programmeStates: Record<ManagedProgramme["status"], Look> = {
  OPEN: ["Open", "good"],
  PAUSED: ["Paused", "now"],
  CLOSED: ["Closed", "plain"],
  DRAFT: ["Draft", "plain"],
};
export const centreStates: Record<Centre["status"], Look> = {
  OPEN: ["Open", "good"],
  LIMITED: ["Limited hours", "now"],
  CLOSED: ["Closed", "bad"],
};
export const summitStates: Record<SummitStatus, Look> = {
  NEW: ["New", "plain"],
  INCOMPLETE: ["Incomplete", "now"],
  POSSIBLE_DUPLICATE: ["Possible duplicate", "now"],
  MERGED: ["Merged", "plain"],
  INVITED: ["Invited", "good"],
  ACTIVATED: ["Joined", "done"],
};

export const StateTag = ({ look: [label, tone] }: { look: Look }) => (
  <Tag tone={tone}>{label}</Tag>
);
export const SuspendedTag = () => <Tag tone="bad">Suspended</Tag>;

/** The labels as choices for a filter or a form. */
export const choices = (looks: Record<string, Look>): [string, string][] =>
  Object.entries(looks).map(([value, [label]]) => [value, label]);
