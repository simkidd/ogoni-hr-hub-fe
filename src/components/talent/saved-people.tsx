"use client";
import { X } from "lucide-react";
import { useState } from "react";
import {
  Initials,
  ItemList,
  Nothing,
  PageHead,
} from "@/components/dashboard/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { useRemoveSaved } from "@/hooks/mutations/use-support-actions";
import { useSavedItems } from "@/hooks/queries/use-saved-items";
import { formatRecent } from "@/lib/format";
import type { SavedItem } from "@/interfaces/saved-item.interface";
import type { PersonPanelProps } from "./person-panel";
import { Tooltip } from "@/components/ui/tooltip";

type Person = NonNullable<SavedItem["person"]>;

/** People kept for later. `Panel` shows one of them. */
export function SavedPeople({
  intro,
  findHref,
  Panel,
}: {
  intro: string;
  findHref: string;
  Panel: React.ComponentType<PersonPanelProps>;
}) {
  const saved = useSavedItems();
  const remove = useRemoveSaved();
  const [selected, setSelected] = useState<Person | null>(null);
  return (
    <>
      <PageHead title="Saved" intro={intro}>
        <ButtonLink href={findHref} variant="outline">
          Find talent
        </ButtonLink>
      </PageHead>
      <QueryState queries={[saved]}>
        {() => {
          const people = saved.data!.flatMap(({ person, ...item }) =>
            person ? [{ ...item, person }] : [],
          );
          return people.length ? (
            <ItemList>
              {people.map(({ id, person, createdAt }) => (
                <li key={id} className="flex items-center gap-3.5 py-4">
                  <Initials name={person.name} />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[15px] font-semibold">{person.name}</h2>
                    <p className="text-sm text-muted">{person.occupation}</p>
                  </div>
                  <span className="text-sm text-muted max-sm:hidden">
                    Saved {formatRecent(createdAt)}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    aria-label={`View ${person.name}`}
                    onClick={() => setSelected(person)}
                  >
                    View
                  </Button>
                  <Tooltip text="Remove">
                    <button
                      type="button"
                      aria-label={`Remove ${person.name}`}
                      disabled={remove.isPending}
                      onClick={() => remove.mutate(id)}
                      className="-ml-2 grid size-10 shrink-0 place-items-center rounded text-muted hover:bg-sage hover:text-ink"
                    >
                      <X aria-hidden className="size-5" />
                    </button>
                  </Tooltip>
                </li>
              ))}
            </ItemList>
          ) : (
            <Nothing>
              Nobody saved yet. Press Save on a person to keep them here.
            </Nothing>
          );
        }}
      </QueryState>
      <Panel person={selected} onClose={() => setSelected(null)} />
    </>
  );
}
