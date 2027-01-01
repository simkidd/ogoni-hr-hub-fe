import { Tag, type Tone } from "@/components/dashboard/parts";
import { Part } from "@/components/dashboard/record-parts";

/** The skills an employer needs come first, apart from the others. */
export function SkillLists({
  skills,
  wanted,
  title,
}: {
  skills: string[];
  wanted: string[];
  /** Above the skills that are needed. */
  title: string;
}) {
  const fits = skills.filter((s) => wanted.includes(s));
  const others = skills.filter((s) => !wanted.includes(s));
  return (
    <>
      {fits.length > 0 && (
        <Part title={title}>
          <Tags items={fits} tone="good" />
        </Part>
      )}
      {others.length > 0 && (
        <Part title={fits.length ? "Other skills" : "Skills"}>
          <Tags items={others} />
        </Part>
      )}
    </>
  );
}

export const Tags = ({ items, tone }: { items: string[]; tone?: Tone }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li key={item}>
        <Tag tone={tone}>{item}</Tag>
      </li>
    ))}
  </ul>
);
