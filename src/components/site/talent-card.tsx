import { BadgeCheck } from "lucide-react";
import Link from "next/link";
import { joined, placeOf } from "@/lib/format";
import type { Talent } from "@/interfaces/talent.interface";
import type { Verification } from "@/interfaces/verification.interface";
import { Photo } from "./photo";

export const Verified = ({
  status,
  noun,
}: {
  status: Verification;
  noun?: string;
}) =>
  status === "VERIFIED" ? (
    <span className="font-semibold text-forest">
      Verified{noun && ` ${noun}`}
    </span>
  ) : (
    <span className="font-semibold text-[#85590b]">Verification pending</span>
  );

export function TalentCard({ person }: { person: Talent }) {
  const { name } = person;
  return (
    <li className="group relative">
      <Photo label={`Portrait: ${name}`} className="aspect-[4/5]" />
      <h3 className="mt-3 font-display text-[19px] font-semibold tracking-[-0.01em]">
        <Link
          href={`/talent/${person.id}`}
          className="group-hover:text-forest group-hover:underline after:absolute after:inset-0"
        >
          {name}
        </Link>
        {person.verification === "VERIFIED" && (
          <BadgeCheck
            role="img"
            aria-label="Verified"
            className="ml-1.5 inline size-5 fill-forest align-[-4px] text-white"
          />
        )}
      </h3>
      <p className="mt-1 text-sm">
        {joined(", ", person.occupation, placeOf(person))}
      </p>
      <p className="mt-1 text-sm text-muted">
        {person.skills.slice(0, 2).join(", ")}
      </p>
    </li>
  );
}
