import { formatDate } from "@/lib/format";
import type { SavedItem } from "@/interfaces/saved-item.interface";
import type { WorkCard } from "./work-cards";

/** How many jobs are saved, and when the next one closes. */
export function savedJobsCard(items: SavedItem[], base: string): WorkCard {
  const jobs = items.flatMap((s) => (s.job ? [s.job] : []));
  const nextToClose = jobs
    .flatMap(({ status, closesAt }) =>
      status === "OPEN" && closesAt && new Date(closesAt) > new Date()
        ? [closesAt]
        : [],
    )
    .sort()[0];
  return {
    label: "Saved jobs",
    count: jobs.length,
    text: nextToClose
      ? `Next one closes ${formatDate(nextToClose)}`
      : "Keep jobs here for later",
    href: `${base}/saved`,
  };
}
