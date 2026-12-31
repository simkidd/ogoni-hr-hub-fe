import { VerifiedBadge } from "@/components/site/verified-badge";
import { availabilities, joined, jobTypes, placeOf, years } from "@/lib/format";
import type { MyProfile } from "@/interfaces/profile.interface";

/** The person's CV as one page. This is also what gets printed. */
export function CvPaper({ profile }: { profile: MyProfile }) {
  const { work, skills } = profile;
  return (
    <article
      aria-label="CV"
      className="rounded border border-rule bg-white px-5 py-7 sm:px-10 sm:py-10 print:border-0 print:p-0"
    >
      <header className="border-b-3 border-gold pb-6">
        <h2 className="font-display text-[28px] leading-tight font-bold tracking-[-0.03em] sm:text-[34px]">
          {profile.fullName}
          <VerifiedBadge
            status={profile.verification}
            className="size-6 align-[-4px] print:hidden"
          />
        </h2>
        <p className="mt-1 text-lg font-medium text-forest">
          {work?.occupation ?? "Add your occupation"}
        </p>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
          {placeOf(profile) && <span>{placeOf(profile)}</span>}
          <span>{profile.phone}</span>
          <span className="break-all">{profile.email}</span>
        </p>
      </header>
      <div className="grid gap-x-10 sm:grid-cols-[minmax(0,1fr)_200px]">
        <div>
          <Section title="About" empty="Say who you are and what you do best.">
            {work?.bio}
          </Section>
          <Section
            title="Work history"
            empty="List where you worked, what you did and when."
          >
            {work?.workHistory}
          </Section>
        </div>
        <div>
          <Section title="Skills" empty="Add your skills.">
            {skills.length > 0 && (
              <ul className="grid gap-1">
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            )}
          </Section>
          <Section title="Experience" empty="Add your years of experience.">
            {!!work?.yearsExperience && years(work.yearsExperience)}
          </Section>
          <Section title="Education" empty="Add your education.">
            {work?.education}
          </Section>
          <Section title="Certifications" empty="Add your certifications.">
            {work?.certification}
          </Section>
          {work && (
            <Section title="Looking for">
              {joined(
                ", ",
                work.employmentPreference
                  ? jobTypes[work.employmentPreference]
                  : "Any work",
                availabilities[work.availability].toLowerCase(),
              )}
            </Section>
          )}
        </div>
      </div>
    </article>
  );
}

/** An empty part asks for its text on the screen, and is left out of print. */
const Section = ({
  title,
  empty,
  children,
}: {
  title: string;
  empty?: string;
  children?: React.ReactNode;
}) => (
  <section className={`mt-6 ${children ? "" : "print:hidden"}`}>
    <h3 className="font-display text-base font-semibold text-forest">
      {title}
    </h3>
    <div
      className={`mt-1.5 text-[15px] break-words whitespace-pre-line ${children ? "" : "text-muted"}`}
    >
      {children || empty}
    </div>
  </section>
);
