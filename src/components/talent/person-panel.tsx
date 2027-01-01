"use client";
import { useState } from "react";
import { Initials } from "@/components/dashboard/parts";
import {
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { SkillLists } from "@/components/employer/skill-lists";
import { ContactModal } from "@/components/site/contact-modal";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { QueryState } from "@/components/ui/query-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import {
  useRemoveSaved,
  useSavePerson,
} from "@/hooks/mutations/use-support-actions";
import { useSavedItems } from "@/hooks/queries/use-saved-items";
import { useTalentProfile } from "@/hooks/queries/use-talent";
import { availabilities, joined, placeOf, years } from "@/lib/format";
import type { Talent } from "@/interfaces/talent.interface";

export interface PersonPanelProps {
  person: Pick<Talent, "id" | "name"> | null;
  onClose: () => void;
}

/** One person from the talent directory, with writing to them and saving them. */
export function PersonPanel({
  person,
  onClose,
  company,
  wantedSkills = [],
  note,
}: PersonPanelProps & {
  /** Goes after the name of the person who writes. */
  company?: string;
  /** Shown first, apart from the other skills. */
  wantedSkills?: string[];
  /** When the full name and phone number are shared. */
  note: string;
}) {
  const [writing, setWriting] = useState(false);
  const profile = useTalentProfile(person?.id ?? null);
  return (
    <>
      <Drawer open={!!person} onClose={onClose} label="Person">
        {person && (
          <>
            <PanelHead
              icon={<Initials name={person.name} />}
              title={
                <>
                  {person.name}
                  {profile.data && (
                    <VerifiedBadge status={profile.data.verification} />
                  )}
                </>
              }
              text={
                profile.data &&
                joined(", ", profile.data.occupation, placeOf(profile.data))
              }
              onClose={onClose}
            />
            <PanelBody>
              <QueryState
                queries={[profile]}
                skeleton={
                  <div className="py-5">
                    <ListSkeleton rows={3} />
                  </div>
                }
              >
                {() => (
                  <div className="divide-y divide-line">
                    <SkillLists
                      skills={profile.data!.skills}
                      wanted={wantedSkills}
                      title="Skills your open jobs ask for"
                    />
                    <About person={profile.data!} />
                    <Part>
                      <p className="text-muted">{note}</p>
                    </Part>
                  </div>
                )}
              </QueryState>
            </PanelBody>
            <div className="flex gap-2.5 border-t border-rule px-5 py-4 sm:px-6">
              <Button
                type="button"
                className="flex-1"
                disabled={!profile.data}
                onClick={() => setWriting(true)}
              >
                Contact
              </Button>
              <SaveToggle id={person.id} />
            </div>
          </>
        )}
      </Drawer>
      <ContactModal
        to={
          writing && person
            ? { name: person.name, target: { recipientId: person.id } }
            : null
        }
        company={company}
        onClose={() => setWriting(false)}
      />
    </>
  );
}

const About = ({ person: p }: { person: Talent }) => (
  <>
    {p.bio && (
      <Part title="About">
        <p className="break-words whitespace-pre-line">{p.bio}</p>
      </Part>
    )}
    <Part title="Experience">
      <Facts
        rows={[
          ["Years", p.yearsExperience !== null && years(p.yearsExperience)],
          ["Education", p.education],
          ["Certificates", p.certification],
          ["Availability", availabilities[p.availability]],
        ]}
      />
    </Part>
  </>
);

function SaveToggle({ id }: { id: string }) {
  const items = useSavedItems();
  const save = useSavePerson();
  const remove = useRemoveSaved();
  const saved = items.data?.find((s) => s.person?.id === id);
  return (
    <Button
      type="button"
      variant="outline"
      disabled={!items.data}
      pending={save.isPending || remove.isPending}
      onClick={() => (saved ? remove.mutate(saved.id) : save.mutate(id))}
    >
      {saved ? "Unsave" : "Save"}
    </Button>
  );
}
