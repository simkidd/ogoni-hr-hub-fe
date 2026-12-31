"use client";
import Link from "next/link";
import { useState } from "react";
import { FactList } from "@/components/site/record-list";
import { textLink } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import { useProfile } from "@/hooks/queries/use-profile";
import { jobTypes, years } from "@/lib/format";
import type { MyProfile } from "@/interfaces/profile.interface";
import { ContactDetails } from "./contact-details";
import { Box, PageHead, Panel } from "./parts";
import { EditWorkForm } from "./edit-work-form";
import { PersonNotice } from "./verification-notice";
import { isListed, ShareButton, WorkCard } from "./work-card";

export function MyWorkCard() {
  const profile = useProfile();
  const [editing, setEditing] = useState(false);
  const close = () => setEditing(false);
  return (
    <>
      <PageHead
        title="Work card"
        intro="What customers and employers see, and how we reach you."
      >
        <Button
          type="button"
          variant="outline"
          disabled={!profile.data}
          onClick={() => setEditing(true)}
        >
          Edit card
        </Button>
      </PageHead>
      <QueryState queries={[profile]}>
        {() => <Content profile={profile.data!} />}
      </QueryState>
      <FormModal
        open={editing}
        onClose={close}
        title="Edit work card"
        text="Your skills decide which jobs we show you."
      >
        {profile.data && (
          <EditWorkForm
            profile={profile.data}
            kind="trade"
            savedText="Work card saved."
            onClose={close}
          />
        )}
      </FormModal>
    </>
  );
}

function Content({ profile }: { profile: MyProfile }) {
  const { work } = profile;
  const listed = isListed(profile);
  return (
    <>
      <PersonNotice profile={profile} />
      <div className="grid items-start gap-4.5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        <WorkCard profile={profile}>
          {listed ? (
            <>
              <ShareButton profile={profile} />
              <Link
                href={`/talent/${profile.id}`}
                className={`${textLink} text-[15px] text-white`}
              >
                See your public page
              </Link>
            </>
          ) : (
            <p className="text-[15px] text-white/85">
              Customers cannot see this card yet.
              {work &&
                !work.isPublic &&
                " Edit it and choose to show your profile."}
            </p>
          )}
        </WorkCard>
        <div className="grid gap-4.5">
          <Completion profile={profile} />
          <Box title="Details">
            <FactList
              facts={[
                [
                  "Experience",
                  work?.yearsExperience
                    ? years(work.yearsExperience)
                    : "Not added",
                ],
                ["Education", work?.education ?? "Not added"],
                ["Certifications", work?.certification ?? "Not added"],
                [
                  "Looking for",
                  work?.employmentPreference
                    ? jobTypes[work.employmentPreference]
                    : "Any work",
                ],
                ["Public directory", listed ? "Shown" : "Hidden"],
              ]}
            />
            <Text title="About you" empty="Say what you do and where you work.">
              {work?.bio}
            </Text>
            <Text title="Work history" empty="List the work you are proud of.">
              {work?.workHistory}
            </Text>
          </Box>
        </div>
      </div>
      <Panel title="Your contact details">
        <ContactDetails profile={profile} withCommunity />
      </Panel>
    </>
  );
}

/** What is left to fill in. Shows nothing when the card is complete. */
function Completion({ profile }: { profile: MyProfile }) {
  const { completion, communityId, skills, work } = profile;
  if (completion >= 100) return null;
  const missing = Object.entries({
    "your trade": work?.occupation,
    skills: skills.length,
    "years of experience": work?.yearsExperience,
    education: work?.education,
    certifications: work?.certification,
    "a few words about you": work?.bio,
    "your community, in your contact details": communityId,
  }).flatMap(([name, value]) => (value ? [] : [name]));
  return (
    <Box title={`Your card is ${completion}% complete`}>
      <div aria-hidden className="h-2 overflow-hidden rounded-full bg-sage">
        <div
          className="h-full rounded-full bg-gold"
          style={{ width: `${completion}%` }}
        />
      </div>
      <p className="mt-3 text-[15px]">
        A full card gets more customers. Still to add: {missing.join(", ")}.
      </p>
    </Box>
  );
}

const Text = ({
  title,
  empty,
  children,
}: {
  title: string;
  empty: string;
  children?: string | null;
}) => (
  <section className="mt-5">
    <h3 className="font-semibold">{title}</h3>
    <p
      className={`mt-1 text-[15px] whitespace-pre-line ${children ? "" : "text-muted"}`}
    >
      {children || empty}
    </p>
  </section>
);
