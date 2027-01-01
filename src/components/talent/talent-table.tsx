import { PageButtons } from "@/components/dashboard/page-buttons";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import { ListFilters } from "@/components/ui/list-filters";
import { RecordTable } from "@/components/ui/record-table";
import { useTalentFilterOptions } from "@/hooks/queries/use-talent";
import type { PageMeta } from "@/lib/api-response";
import { availabilities, placeOf, years } from "@/lib/format";
import type {
  Availability,
  MatchingTalent,
  Talent,
  TalentFilter,
} from "@/interfaces/talent.interface";

const isMatch = (p: Talent | MatchingTalent): p is MatchingTalent =>
  "matchingSkills" in p;

/** People from the talent directory. `skills` is the name of that column. */
export const TalentTable = ({
  people,
  skills = "Skills",
  onView,
  onPage,
}: {
  people: { items: (Talent | MatchingTalent)[]; meta: PageMeta };
  skills?: string;
  onView: (person: Talent) => void;
  onPage: (page: number) => void;
}) => (
  <RecordTable
    columns={[
      "Name",
      "Occupation",
      "Place",
      "Experience",
      skills,
      "Availability",
    ]}
    rows={people.items.map((p) => ({
      id: p.id,
      cells: [
        <>
          {p.name}
          <VerifiedBadge status={p.verification} />
        </>,
        p.occupation,
        placeOf(p),
        p.yearsExperience !== null && years(p.yearsExperience),
        (isMatch(p) ? p.matchingSkills : p.skills).slice(0, 2).join(", "),
        availabilities[p.availability],
      ],
      actions: (
        <Button
          type="button"
          variant="outline"
          aria-label={`View ${p.name}`}
          onClick={() => onView(p)}
        >
          View
        </Button>
      ),
    }))}
    footer={<PageButtons meta={people.meta} onPage={onPage} />}
  />
);

/** Search and filters for the whole directory. `withCommunity` adds the choice of one community. */
export function TalentFilters({
  filter,
  change,
  reset,
  withCommunity = false,
}: {
  filter: TalentFilter;
  change: (part: Partial<TalentFilter>) => void;
  reset?: () => void;
  withCommunity?: boolean;
}) {
  const options = useTalentFilterOptions().data;
  return (
    <ListFilters
      search={{
        label: "First name, skill or place",
        value: filter.q,
        onSearch: (q) => change({ q }),
      }}
      selects={[
        {
          label: "All occupations",
          value: filter.occupation,
          options: options?.occupations.map((o) => [o, o]) ?? [],
          onChange: (occupation) => change({ occupation }),
        },
        {
          label: "All LGAs",
          value: filter.lga,
          options: options?.lgas.map((l) => [l, l]) ?? [],
          // A community belongs to one LGA.
          onChange: (lga) => change({ lga, community: "" }),
        },
        ...(withCommunity
          ? [
              {
                label: "All communities",
                value: filter.community ?? "",
                options: communitiesIn(
                  options?.communities,
                  filter.lga,
                  filter.community,
                ),
                onChange: (community: string) => change({ community }),
              },
            ]
          : []),
        {
          label: "Any availability",
          value: filter.availability,
          options: Object.entries(availabilities),
          onChange: (value) =>
            change({ availability: value as Availability | "" }),
        },
      ]}
      onReset={reset}
    />
  );
}

/** For a list to choose from. The chosen one stays in it, even when nobody there is listed. */
export const communitiesIn = (
  all: { name: string; lga: string }[] = [],
  lga: string,
  chosen = "",
): [value: string, label: string][] => {
  const names = all.filter((c) => !lga || c.lga === lga).map((c) => c.name);
  if (chosen && !names.includes(chosen)) names.push(chosen);
  return [...new Set(names)].sort().map((name) => [name, name]);
};
