"use client";
import { Briefcase, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { textLink } from "@/components/site/section";
import { PersonPanel } from "@/components/talent/person-panel";
import { Button } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { useRemoveSaved } from "@/hooks/mutations/use-support-actions";
import { useSavedItems } from "@/hooks/queries/use-saved-items";
import { formatDate, joined } from "@/lib/format";
import type { SavedItem } from "@/interfaces/saved-item.interface";
import { JobPanel } from "./job-panel";
import { IconBox, Initials, ItemList, Nothing, PageHead, Panel } from "./parts";
import { Tooltip } from "@/components/ui/tooltip";

/** `jobsBase` is the dashboard of people who apply for jobs. */
export function SavedItems({ jobsBase }: { jobsBase?: string }) {
  const saved = useSavedItems();
  const [selected, setSelected] = useState<SavedItem | null>(null);
  const close = () => setSelected(null);
  return (
    <>
      <PageHead title="Saved" intro="People and jobs you kept for later." />
      <QueryState queries={[saved]}>
        {() => {
          const people = saved.data!.filter((s) => s.person);
          const jobs = saved.data!.filter((s) => s.job);
          if (!people.length && !jobs.length)
            return (
              <Nothing>
                Nothing saved yet. Press Save on a{" "}
                <Link href="/talent" className={textLink}>
                  person
                </Link>{" "}
                or a{" "}
                <Link
                  href={jobsBase ? `${jobsBase}/jobs` : "/jobs"}
                  className={textLink}
                >
                  job
                </Link>{" "}
                to keep it here.
              </Nothing>
            );
          return (
            <>
              {people.length > 0 && (
                <Panel title="People">
                  <ItemList>
                    {people.map((s) => (
                      <SavedRow key={s.id} item={s} onView={setSelected} />
                    ))}
                  </ItemList>
                </Panel>
              )}
              {jobs.length > 0 && (
                <Panel title="Jobs">
                  <ItemList>
                    {jobs.map((s) => (
                      <SavedRow key={s.id} item={s} onView={setSelected} />
                    ))}
                  </ItemList>
                </Panel>
              )}
            </>
          );
        }}
      </QueryState>
      <PersonPanel
        person={selected?.person ?? null}
        onClose={close}
        note="Only the first name is shown until they answer your message."
      />
      <JobPanel job={selected?.job ?? null} base={jobsBase} onClose={close} />
    </>
  );
}

function SavedRow({
  item,
  onView,
}: {
  item: SavedItem;
  onView: (item: SavedItem) => void;
}) {
  const { id, person, job } = item;
  const remove = useRemoveSaved();
  const title = person?.name ?? job!.title;
  const closed =
    job &&
    (job.status !== "OPEN" ||
      (job.closesAt !== null && new Date(job.closesAt) <= new Date()));
  return (
    <li className="flex items-center gap-3.5 py-4">
      {person ? <Initials name={person.name} /> : <IconBox icon={Briefcase} />}
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold">{title}</h3>
        <p className="text-sm text-muted">
          {person
            ? person.occupation
            : joined(
                ", ",
                job!.employer,
                job!.location,
                closed
                  ? "closed"
                  : job!.closesAt && `closes ${formatDate(job!.closesAt)}`,
              )}
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        aria-label={`View ${title}`}
        onClick={() => onView(item)}
      >
        View
      </Button>
      <Tooltip text="Remove">
        <button
          type="button"
          aria-label={`Remove ${title}`}
          disabled={remove.isPending}
          onClick={() => remove.mutate(id)}
          className="grid size-10 shrink-0 -ml-2 place-items-center rounded text-muted hover:bg-sage hover:text-ink"
        >
          <X aria-hidden className="size-5" />
        </button>
      </Tooltip>
    </li>
  );
}
