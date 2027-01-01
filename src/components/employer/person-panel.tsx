"use client";
import { useState } from "react";
import { Initials } from "@/components/dashboard/parts";
import {
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { FormModal } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import { useSavePerson } from "@/hooks/mutations/use-hiring-actions";
import { useRemoveSaved } from "@/hooks/mutations/use-support-actions";
import { useCompany } from "@/hooks/queries/use-company";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useMyJobs } from "@/hooks/queries/use-hiring";
import { useSavedItems } from "@/hooks/queries/use-saved-items";
import { useTalentProfile } from "@/hooks/queries/use-talent";
import { availabilities, joined, placeOf, years } from "@/lib/format";
import type { Talent } from "@/interfaces/talent.interface";
import { SkillLists } from "./skill-lists";

/** One person from the talent directory, with writing to them and saving them. */
export function PersonPanel({
  person,
  onClose,
}: {
  person: Pick<Talent, "id" | "name"> | null;
  onClose: () => void;
}) {
  const [writing, setWriting] = useState(false);
  const { data: user } = useCurrentUser();
  const company = useCompany().data;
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
                {() => <Details person={profile.data!} />}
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
      <FormModal
        open={writing && !!person}
        onClose={() => setWriting(false)}
        title={`Contact ${person?.name ?? ""}`}
        text="They answer to your email address."
      >
        {person && (
          <div className="overflow-y-auto px-5 py-5 sm:px-6">
            <EnquiryForm
              target={{ recipientId: person.id }}
              from={{
                name: joined(", ", user?.fullName, company?.name).slice(0, 120),
                email: user?.email ?? "",
              }}
              onSent={() => setWriting(false)}
            />
          </div>
        )}
      </FormModal>
    </>
  );
}

function Details({ person: p }: { person: Talent }) {
  const jobs = useMyJobs().data ?? [];
  const wanted = jobs
    .filter((j) => j.status === "OPEN")
    .flatMap((j) => j.skills);
  return (
    <div className="divide-y divide-line">
      <SkillLists
        skills={p.skills}
        wanted={wanted}
        title="Skills your open jobs ask for"
      />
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
      <Part>
        <p className="text-muted">
          You see the full name and phone number when they apply for one of your
          jobs, or answer your message.
        </p>
      </Part>
    </div>
  );
}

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
