"use client";
import { Briefcase, X } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { textLink } from "@/components/site/section";
import { QueryState } from "@/components/ui/query-state";
import { useRemoveSaved } from "@/hooks/mutations/use-support-actions";
import { useSavedItems } from "@/hooks/queries/use-saved-items";
import { formatDate, joined } from "@/lib/format";
import type { SavedItem } from "@/interfaces/saved-item.interface";
import { IconBox, Initials, ItemList, Nothing, PageHead, Panel } from "./parts";

export function SavedItems() {
  const saved = useSavedItems();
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
                <Link href="/jobs" className={textLink}>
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
                      <SavedRow key={s.id} item={s} />
                    ))}
                  </ItemList>
                </Panel>
              )}
              {jobs.length > 0 && (
                <Panel title="Jobs">
                  <ItemList>
                    {jobs.map((s) => (
                      <SavedRow key={s.id} item={s} />
                    ))}
                  </ItemList>
                </Panel>
              )}
            </>
          );
        }}
      </QueryState>
    </>
  );
}

function SavedRow({ item: { id, person, job } }: { item: SavedItem }) {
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
        <h3 className="text-[15px] font-semibold">
          <Link
            href={person ? `/talent/${person.id}` : `/jobs/${job!.id}`}
            className="hover:text-forest hover:underline"
          >
            {title}
          </Link>
        </h3>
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
      <button
        type="button"
        aria-label={`Remove ${title}`}
        title="Remove"
        disabled={remove.isPending}
        onClick={() =>
          remove.mutate(id, {
            onSuccess: () => toast.success("Removed from your saved list."),
          })
        }
        className="grid size-10 shrink-0 place-items-center rounded text-muted hover:bg-sage hover:text-ink"
      >
        <X aria-hidden className="size-5" />
      </button>
    </li>
  );
}
