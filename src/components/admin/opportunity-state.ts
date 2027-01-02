import type { ManagedProgramme } from "@/interfaces/funding.interface";

/** Programmes, courses and scholarships open and close in the same way. */
export type State = ManagedProgramme["status"];
type Dated = Pick<ManagedProgramme, "status" | "closesAt">;

/** An open one is closed once its last day has passed. */
export const stateOf = ({ status, closesAt }: Dated): State =>
  status === "OPEN" && closesAt && new Date(closesAt) < new Date()
    ? "CLOSED"
    : status;

const next: Record<State, State[]> = {
  OPEN: ["PAUSED", "CLOSED"],
  PAUSED: ["OPEN", "CLOSED"],
  CLOSED: ["OPEN"],
  DRAFT: ["OPEN"],
};

/** Once the last day has passed, only a new date opens it again. */
export const statusChoices = (item: Dated): State[] =>
  stateOf(item) === item.status ? next[item.status] : [];
