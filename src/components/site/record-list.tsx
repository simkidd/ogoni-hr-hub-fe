import Link from "next/link";
import { LinkSpinner } from "@/components/ui/spinner";
import { textLink } from "./section";

export const RecordList = ({ children }: { children: React.ReactNode }) => <ul className="divide-y divide-rule border-t border-rule">{children}</ul>;

interface RecordRowProps { title: string; subtitle: string; detail?: string; href?: string; linkLabel?: string }

export function RecordRow({ title, subtitle, detail, href, linkLabel }: RecordRowProps) {
  return (
    <li className={`grid items-center gap-x-8 gap-y-2 py-6 ${detail ? "sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto]" : "grid-cols-[minmax(0,1fr)_auto]"}`}>
      <div>
        <h3 className="font-display text-[19px] font-semibold tracking-[-0.01em]">{title}</h3>
        <p className="mt-0.5 text-sm text-muted">{subtitle}</p>
      </div>
      {detail && <p className="text-sm">{detail}</p>}
      {href && <Link href={href} aria-label={`${linkLabel}: ${title}`} className={textLink}>{linkLabel}<LinkSpinner /></Link>}
    </li>
  );
}

export function FactList({ facts }: { facts: [string, string][] }) {
  return (
    <dl className="divide-y divide-rule border-y border-rule text-[15px]">
      {facts.map(([name, value]) => (
        <div key={name} className="flex justify-between gap-6 py-3">
          <dt>{name}</dt>
          <dd className="text-right font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function NoResults({ hint, clearHref }: { hint: string; clearHref: string }) {
  return (
    <div className="border-t border-rule py-8">
      <h2 className="font-display text-2xl font-semibold">Nothing that fits yet?</h2>
      <p className="mt-1 text-muted">{hint}</p>
      <Link href={clearHref} className={`${textLink} mt-4 inline-block`}>Clear filters<LinkSpinner /></Link>
    </div>
  );
}
