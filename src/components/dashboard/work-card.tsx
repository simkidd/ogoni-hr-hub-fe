"use client";
import { toast } from "sonner";
import { VerifiedBadge } from "@/components/site/verified-badge";
import { Button } from "@/components/ui/button";
import { availabilities, joined, placeOf, years } from "@/lib/format";
import type { MyProfile } from "@/interfaces/profile.interface";

/** Customers see a first name and an initial, as on the public page. */
const publicName = (fullName: string) => {
  const [first, ...rest] = fullName.split(" ");
  const last = rest.at(-1);
  return last ? `${first} ${last[0]}.` : first;
};

/** The person has a public page. The API uses the same rule. */
export const isListed = ({ work, verification }: MyProfile) =>
  !!work?.isPublic && verification !== "REJECTED";

/** The person's trade, skills and experience, as customers see them. `children` are the buttons. */
export function WorkCard({
  profile,
  children,
}: {
  profile: MyProfile;
  children: React.ReactNode;
}) {
  const { work, skills } = profile;
  const name = publicName(profile.fullName);
  return (
    <section
      aria-label="My work card"
      className="on-dark rounded bg-forest p-5 text-white"
    >
      <p className="text-sm text-white/85">My work card</p>
      <div className="mt-3 flex items-center gap-3.5">
        <span
          aria-hidden
          className="grid size-13.5 shrink-0 place-items-center rounded-full bg-mint text-lg font-semibold text-forest"
        >
          {name.replace(/[^A-Z]/g, "").slice(0, 2)}
        </span>
        <div className="min-w-0">
          <h2 className="font-display text-xl leading-tight font-bold tracking-[-0.02em]">
            {name}
            <VerifiedBadge
              status={profile.verification}
              className="size-5 align-[-4px] !fill-white !text-forest"
            />
          </h2>
          <p className="mt-0.5 text-[15px] text-white/85">
            {joined(", ", work?.occupation, placeOf(profile)) ||
              "Add your trade and community"}
          </p>
        </div>
      </div>
      {skills.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-sm bg-mint px-2.5 py-1 text-[13px] leading-tight font-semibold text-forest"
            >
              {skill}
            </li>
          ))}
        </ul>
      )}
      {work && (
        <ul className="mt-4 grid gap-1.5 text-[15px]">
          {!!work.yearsExperience && (
            <li>{years(work.yearsExperience)} of experience</li>
          )}
          {work.certification && <li>{work.certification}</li>}
          <li>{availabilities[work.availability]}</li>
        </ul>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        {children}
      </div>
    </section>
  );
}

/** Opens the phone's share menu, or copies the link where there is none. */
export function ShareButton({
  profile,
  label = "Share card",
  sendTo = "a customer",
  variant,
}: {
  profile: MyProfile;
  label?: string;
  sendTo?: string;
  variant?: "outline";
}) {
  const share = async () => {
    const url = `${window.location.origin}/talent/${profile.id}`;
    const title = joined(
      ", ",
      publicName(profile.fullName),
      profile.work?.occupation,
    );
    if (navigator.share) {
      // Closing the menu without choosing is not an error.
      await navigator.share({ title, url }).catch(() => {});
      return;
    }
    await navigator.clipboard.writeText(url).then(
      () => toast.success(`Link copied. Send it to ${sendTo}.`),
      () => toast.error("The link could not be copied."),
    );
  };
  return (
    <Button type="button" variant={variant} onClick={() => void share()}>
      {label}
    </Button>
  );
}
