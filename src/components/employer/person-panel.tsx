"use client";
import {
  PersonPanel as SharedPanel,
  type PersonPanelProps,
} from "@/components/talent/person-panel";
import { useCompany } from "@/hooks/queries/use-company";
import { useMyJobs } from "@/hooks/queries/use-hiring";

/** One person, with the skills this employer's open jobs ask for first. */
export function PersonPanel(props: PersonPanelProps) {
  const company = useCompany().data;
  const jobs = useMyJobs().data ?? [];
  return (
    <SharedPanel
      {...props}
      company={company?.name}
      wantedSkills={jobs
        .filter((j) => j.status === "OPEN")
        .flatMap((j) => j.skills)}
      note="You see the full name and phone number when they apply for one of your jobs, or answer your message."
    />
  );
}
