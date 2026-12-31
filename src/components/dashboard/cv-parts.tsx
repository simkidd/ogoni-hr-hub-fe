import { Check, Circle } from "lucide-react";
import type { MyProfile } from "@/interfaces/profile.interface";

/** What a full CV has, and whether it is filled in. */
const cvParts = ({
  work,
  skills,
  communityId,
}: MyProfile): [name: string, done: boolean][] => [
  ["Occupation", !!work?.occupation],
  ["About you", !!work?.bio],
  ["Work history", !!work?.workHistory],
  ["Years of experience", !!work?.yearsExperience],
  ["Skills", skills.length > 0],
  ["Education", !!work?.education],
  ["Certifications", !!work?.certification],
  ["Community", !!communityId],
];

/** A bar and a list of the parts. `onlyMissing` leaves out what is done. */
export function CvProgress({
  profile,
  onlyMissing = false,
}: {
  profile: MyProfile;
  onlyMissing?: boolean;
}) {
  const parts = cvParts(profile);
  const done = parts.filter(([, filled]) => filled).length;
  const shown = onlyMissing ? parts.filter(([, filled]) => !filled) : parts;
  return (
    <>
      <div aria-hidden className="h-2 overflow-hidden rounded-full bg-sage">
        <div
          className="h-full rounded-full bg-forest"
          style={{ width: `${(done / parts.length) * 100}%` }}
        />
      </div>
      <p className="mt-2.5 text-sm text-muted">
        {done === parts.length
          ? "Every part is filled in."
          : `${done} of ${parts.length} parts filled in${onlyMissing ? ". Still to add:" : ""}`}
      </p>
      {shown.length > 0 && (
        <ul className="mt-3 grid gap-2 text-[15px]">
          {shown.map(([name, filled]) => {
            const Icon = filled ? Check : Circle;
            return (
              <li
                key={name}
                className={`flex items-center gap-2.5 ${filled ? "" : "text-muted"}`}
              >
                <Icon
                  aria-hidden
                  className={`size-4.5 shrink-0 ${filled ? "text-forest" : ""}`}
                  strokeWidth={filled ? 2.5 : 1.75}
                />
                {name}
                {!filled && !onlyMissing && (
                  <span className="sr-only">, not added</span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
