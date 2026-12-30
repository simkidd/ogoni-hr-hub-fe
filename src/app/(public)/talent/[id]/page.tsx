import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactPerson } from "@/components/site/contact-person";
import { Photo } from "@/components/site/photo";
import { FactList } from "@/components/site/record-list";
import { SaveButton } from "@/components/site/save-button";
import { detailGrid, Section, TextBlock } from "@/components/site/section";
import { Verified } from "@/components/site/talent-card";
import { availabilities, joined, placeOf, years } from "@/lib/format";
import { publicApi } from "@/lib/public-api";
import type { Talent } from "@/interfaces/talent.interface";

type Props = { params: Promise<{ id: string }> };
const find = async (params: Props["params"]) => publicApi.find<Talent>("/talent", (await params).id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const person = await find(params);
  return { title: person && `${person.name}, ${person.occupation}` };
}

export default async function TalentProfilePage({ params }: Props) {
  const person = await find(params);
  if (!person) notFound();
  const { name } = person;
  const firstName = name.split(" ")[0];
  return (
    <Section className={detailGrid}>
      <div className="grid gap-9">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
          <Photo label={`Portrait: ${name}`} className="aspect-[4/5] w-[220px] shrink-0" />
          <div>
            <h1 className="font-display text-5xl font-bold tracking-[-0.03em]">{name}</h1>
            <p className="mt-2 text-lg">{joined(", ", person.occupation, placeOf(person))}</p>
            <p className="mt-1"><Verified status={person.verification} noun="profile" /></p>
          </div>
        </div>
        {person.bio && <TextBlock title="About">{person.bio}</TextBlock>}
        {person.yearsExperience !== null && <TextBlock title="Experience">{years(person.yearsExperience)} working as {/^[aeiou]/i.test(person.occupation) ? "an" : "a"} {person.occupation.toLowerCase()}.</TextBlock>}
        {person.skills.length > 0 && <TextBlock title="Portfolio">
          <div className="mt-5 grid gap-3 text-ink sm:grid-cols-2">
            {person.skills.slice(0, 2).map((s) => <Photo key={s} label={`Photo: ${s.toLowerCase()}`} className="aspect-[4/3]" />)}
          </div>
        </TextBlock>}
      </div>
      <aside className="grid gap-4">
        <FactList facts={[["Availability", availabilities[person.availability]], ["Skills", person.skills.join(", ") || "Not given"], ["Education", person.education ?? "Not given"], ["Certification", person.certification ?? "Not given"]]} />
        <ContactPerson id={person.id} name={firstName} />
        <SaveButton target={{ personId: person.id }}>Save profile</SaveButton>
      </aside>
    </Section>
  );
}
