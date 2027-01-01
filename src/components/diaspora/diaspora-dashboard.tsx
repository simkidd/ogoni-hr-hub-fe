"use client";
import Link from "next/link";
import { useState } from "react";
import { AnswerButtons } from "@/components/dashboard/mentoring";
import {
  Box,
  card,
  Initials,
  Nothing,
  PageHead,
  Panel,
  Tag,
} from "@/components/dashboard/parts";
import { DiasporaNotice } from "@/components/dashboard/verification-notice";
import { WorkCards } from "@/components/dashboard/work-cards";
import {
  ContactModal,
  type ContactTarget,
} from "@/components/site/contact-modal";
import { textLink } from "@/components/site/section";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { PersonLine } from "@/components/talent/person-line";
import { Button, ButtonLink } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { DashboardSkeleton } from "@/components/ui/skeleton";
import { useBusinesses } from "@/hooks/queries/use-businesses";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import {
  useAdviceRequests,
  useMentorProfile,
} from "@/hooks/queries/use-mentorship";
import { useProfile } from "@/hooks/queries/use-profile";
import { useTalent } from "@/hooks/queries/use-talent";
import { oneOf, useUrlFilter } from "@/hooks/use-url-filter";
import {
  availabilities,
  countOf,
  formatWait,
  greeting,
  joined,
  placeOf,
  years,
} from "@/lib/format";
import type { Business } from "@/interfaces/business.interface";
import type { AdviceRequest } from "@/interfaces/mentorship.interface";
import type { MyProfile } from "@/interfaces/profile.interface";
import type { Talent } from "@/interfaces/talent.interface";
import { AdvicePanel, byNeed } from "./advice-panel";
import { BusinessPanel } from "./business-panel";
import { DiasporaPersonPanel } from "./diaspora-person-panel";
import { placeFor, placeQuery, type Near } from "./home-place";

const base = "/dashboard/diaspora";
const shownRequests = 3;
const shownMentees = 4;

export function DiasporaDashboard() {
  const { data: user } = useCurrentUser();
  const profile = useProfile();
  const requests = useAdviceRequests();
  const mentor = useMentorProfile();
  const {
    filter: { near },
    change,
  } = useUrlFilter<{ near: Near }>(
    { near: "" },
    { near: oneOf(["lga", "all"]) },
  );
  const home = profile.data ?? { community: null, lga: null };
  const { community, lga } = placeFor(home, near);
  const inPlace = { q: "", community, lga, page: 1 };
  const businesses = useBusinesses(
    { ...inPlace, category: "", limit: 3 },
    !!profile.data,
  );
  const people = useTalent(
    { ...inPlace, occupation: "", availability: "", limit: 4 },
    !!profile.data,
  );
  // The old lists stay until the new ones are here, so their names must wait too.
  const [loaded, setLoaded] = useState(near);
  if (
    loaded !== near &&
    !businesses.isPlaceholderData &&
    !people.isPlaceholderData
  )
    setLoaded(near);
  const place = placeFor(home, loaded);
  const [openRequest, setOpenRequest] = useState<string | null>(null);
  const [business, setBusiness] = useState<Business | null>(null);
  const [person, setPerson] = useState<Talent | null>(null);
  const [contact, setContact] = useState<ContactTarget | null>(null);

  return (
    <>
      <QueryState
        queries={[profile, requests, mentor, businesses, people]}
        skeleton={<DashboardSkeleton />}
      >
        {() => {
          const me = profile.data!;
          const waiting = requests
            .data!.filter((r) => r.status === "PENDING")
            .sort(byNeed);
          const mentees = requests.data!.filter((r) => r.status === "ACCEPTED");
          return (
            <>
              <PageHead
                title={`${greeting()}, ${user?.fullName.split(" ")[0]}`}
                intro={
                  me.diaspora ? (
                    <>
                      {livesIn(me)}
                      <VerifiedBadge status={me.verification} />
                      {me.verification === "VERIFIED" ? " " : ". "}
                      {waiting.length
                        ? `${countOf(waiting.length, "person asks", "people ask")} for your advice.`
                        : "Nobody is waiting for your advice."}
                    </>
                  ) : (
                    "Support people and businesses at home, wherever you live."
                  )
                }
              >
                <ButtonLink href={`${base}/businesses`} variant="outline">
                  Find businesses
                </ButtonLink>
              </PageHead>

              <DiasporaNotice profile={me} editHref={`${base}/profile`} />
              {!me.diaspora && (
                <Box title="Tell people about yourself">
                  <p className="text-[15px] text-muted">
                    Say where you live and what you do. An officer checks it,
                    and then people can ask for your advice.
                  </p>
                  <ButtonLink href={`${base}/profile`} className="mt-4">
                    Fill in your profile
                  </ButtonLink>
                </Box>
              )}

              <WorkCards
                cards={[
                  {
                    label: "Asking for advice",
                    count: waiting.length,
                    text: waiting.length
                      ? `Longest wait: ${formatWait(waiting[0].createdAt).toLowerCase()}`
                      : "Nobody is waiting",
                    href: `${base}/mentoring?tab=new`,
                  },
                  {
                    label: "People you mentor",
                    count: mentees.length,
                    text: mentees.length
                      ? "You accepted their requests"
                      : "Nobody yet",
                    href: `${base}/mentoring?tab=active`,
                  },
                  {
                    label: `Businesses in ${place.name}`,
                    count: businesses.data!.meta.total,
                    text: "Listed in the directory",
                    href: `${base}/businesses${placeQuery(place)}`,
                  },
                  {
                    label: `Skilled people in ${place.name}`,
                    count: people.data!.meta.total,
                    text: "Listed in the directory",
                    href: `${base}/talent${placeQuery(place)}`,
                  },
                ]}
              />

              <div className="grid items-start gap-4.5 xl:grid-cols-[minmax(0,1fr)_330px]">
                <Box
                  title="Asking for your advice"
                  href={`${base}/mentoring`}
                  link="All mentoring"
                >
                  {waiting.length ? (
                    <ul className="-mb-4 divide-y divide-line border-t border-line">
                      {waiting.slice(0, shownRequests).map((r) => (
                        <Waiting key={r.id} request={r} />
                      ))}
                    </ul>
                  ) : mentor.data ? (
                    <p className="text-muted">
                      New requests show here, longest waiting first.
                    </p>
                  ) : (
                    <>
                      <p className="text-muted">
                        Share what you know. People who want advice send you a
                        request, and you choose whom to accept.
                      </p>
                      <ButtonLink
                        href={`${base}/mentoring`}
                        variant="outline"
                        className="mt-4"
                      >
                        Offer your advice
                      </ButtonLink>
                    </>
                  )}
                </Box>
                <div className="grid gap-4.5">
                  <HomeCommunity
                    profile={me}
                    near={near}
                    onChange={(near) => change({ near })}
                  />
                  <Box title="People you mentor">
                    {mentees.length ? (
                      <ul className="-mb-4 divide-y divide-line border-t border-line">
                        {mentees.slice(0, shownMentees).map((r) => (
                          <PersonLine
                            key={r.id}
                            name={r.mentee.name}
                            text={r.topic}
                            action="Open"
                            onOpen={() => setOpenRequest(r.id)}
                          />
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted">
                        People you accept show here, with their phone and email.
                      </p>
                    )}
                  </Box>
                </div>
              </div>

              <Panel
                title={`Businesses in ${place.name}`}
                href={`${base}/businesses${placeQuery(place)}`}
                linkLabel="All businesses"
              >
                {businesses.data!.items.length ? (
                  <ul className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                    {businesses.data!.items.map((b) => (
                      <BusinessCard
                        key={b.id}
                        business={b}
                        onView={() => setBusiness(b)}
                        onContact={() =>
                          setContact({
                            name: b.name,
                            target: { businessId: b.id },
                          })
                        }
                      />
                    ))}
                  </ul>
                ) : (
                  <Nothing>
                    No businesses from {place.name} are listed yet.
                  </Nothing>
                )}
              </Panel>

              <Panel
                title={`Skilled people in ${place.name}`}
                href={`${base}/talent${placeQuery(place)}`}
                linkLabel="Find talent"
              >
                {people.data!.items.length ? (
                  <ul className={`${card} divide-y divide-line px-5`}>
                    {people.data!.items.map((p) => (
                      <PersonLine
                        key={p.id}
                        name={p.name}
                        badge={<VerifiedBadge status={p.verification} />}
                        text={joined(
                          ", ",
                          p.occupation,
                          loaded !== "" && p.community,
                          p.yearsExperience !== null &&
                            years(p.yearsExperience),
                        )}
                        aside={
                          <Tag
                            tone={
                              p.availability === "AVAILABLE" ? "good" : "plain"
                            }
                          >
                            {availabilities[p.availability]}
                          </Tag>
                        }
                        action="View"
                        onOpen={() => setPerson(p)}
                      />
                    ))}
                  </ul>
                ) : (
                  <Nothing>
                    Nobody from {place.name} is in the directory yet.
                  </Nothing>
                )}
              </Panel>
            </>
          );
        }}
      </QueryState>
      <AdvicePanel
        request={requests.data?.find((r) => r.id === openRequest) ?? null}
        onClose={() => setOpenRequest(null)}
      />
      <BusinessPanel business={business} onClose={() => setBusiness(null)} />
      <DiasporaPersonPanel person={person} onClose={() => setPerson(null)} />
      <ContactModal to={contact} onClose={() => setContact(null)} />
    </>
  );
}

/** "Finance consultant in London, from Bodo" */
const livesIn = ({ diaspora: d, community }: MyProfile) =>
  joined(
    ", ",
    d && `${d.profession ?? "Living"} in ${d.city ?? d.country}`,
    community && `from ${community}`,
  );

const Waiting = ({ request: r }: { request: AdviceRequest }) => (
  <li className="flex gap-3.5 py-4">
    <Initials name={r.mentee.name} />
    <div className="min-w-0 flex-1">
      <div className="flex justify-between gap-4">
        <h3 className="text-[15px] font-semibold">{r.mentee.name}</h3>
        <span className="shrink-0 text-sm text-muted">
          {formatWait(r.createdAt)}
        </span>
      </div>
      <p className="text-sm text-muted">{r.topic}</p>
      {r.message && (
        <p className="mt-1.5 line-clamp-3 text-[15px] break-words">
          {r.message}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2.5">
        <AnswerButtons request={r} />
      </div>
    </div>
  </li>
);

/** Chooses which businesses and people show: from home, the area around it, or everywhere. */
function HomeCommunity({
  profile: me,
  near,
  onChange,
}: {
  profile: MyProfile;
  near: Near;
  onChange: (near: Near) => void;
}) {
  const choices: [near: Near, label: string | null][] = [
    ["", me.community],
    ["lga", me.lga],
    ["all", "All Ogoni"],
  ];
  return (
    <section className="on-dark rounded bg-forest p-5 text-white">
      <h2 className="text-sm">Your home community</h2>
      <p className="mt-0.5 font-display text-2xl font-bold tracking-[-0.02em]">
        {placeOf(me) || "Not added yet"}
      </p>
      <p className="mt-1.5 text-[15px] text-white/90">
        {me.community
          ? "See the businesses and skilled people there, or look across all of Ogoni."
          : "Add it to see the businesses and skilled people there first."}
      </p>
      {me.community ? (
        <div
          role="group"
          aria-label="Show businesses and people from"
          className="mt-4 flex flex-wrap gap-2"
        >
          {choices.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={value === near}
              onClick={() => onChange(value)}
              className="min-h-10 rounded bg-white px-4 text-sm font-semibold text-ink hover:bg-mint aria-pressed:bg-gold"
            >
              {label}
            </button>
          ))}
        </div>
      ) : (
        <ButtonLink href={`${base}/profile`} className="mt-4">
          Add your community
        </ButtonLink>
      )}
    </section>
  );
}

const BusinessCard = ({
  business: b,
  onView,
  onContact,
}: {
  business: Business;
  onView: () => void;
  onContact: () => void;
}) => (
  <li className={`${card} flex flex-col p-5`}>
    <h3 className="font-display text-[17px] font-semibold">
      {b.name}
      <VerifiedBadge status={b.verification} />
    </h3>
    <p className="mt-1 text-[15px] text-muted">{b.category}</p>
    {b.employeeCount !== null && (
      <p className="text-[15px] text-muted">
        {countOf(b.employeeCount, "person", "people")} employed
      </p>
    )}
    <div className="mt-auto flex items-center gap-4 pt-4">
      <Button
        type="button"
        variant="outline"
        aria-label={`Contact ${b.name}`}
        onClick={onContact}
      >
        Contact
      </Button>
      <button
        type="button"
        aria-label={`View ${b.name}`}
        onClick={onView}
        className={`${textLink} min-h-10 text-[15px]`}
      >
        View
      </button>
    </div>
  </li>
);
