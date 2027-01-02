import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { textLink } from "@/components/site/section";
import { CutText } from "@/components/ui/tooltip";

/** The pieces every member dashboard is made of. */
export const card = "rounded border border-rule bg-white";

export function PageHead({
  title,
  intro,
  children,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="min-w-0">
        <h1 className="font-display text-[28px] leading-tight font-bold tracking-[-0.03em] sm:text-4xl">
          {title}
        </h1>
        {intro && <p className="mt-1.5 text-muted">{intro}</p>}
      </div>
      {children}
    </div>
  );
}

export function Panel({
  title,
  href,
  linkLabel,
  children,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="min-w-0">
      <div className="mb-3.5 flex items-baseline justify-between gap-4">
        <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">
          {title}
        </h2>
        {href && (
          <Link href={href} className={`${textLink} shrink-0 text-[15px]`}>
            {linkLabel}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

/** A white card with a title. */
export function Box({
  title,
  href,
  link,
  children,
}: {
  title: string;
  href?: string;
  link?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`${card} min-w-0 p-5`}>
      <div className="mb-3.5 flex items-baseline justify-between gap-4">
        <h2 className="font-display text-[19px] font-semibold tracking-[-0.02em]">
          {title}
        </h2>
        {href && (
          <Link href={href} className={`${textLink} shrink-0 text-[15px]`}>
            {link}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

const tones = {
  done: "bg-forest text-white",
  good: "bg-mint text-forest",
  now: "bg-[#f7e6c0] text-ink",
  plain: "bg-sage text-ink",
  bad: "bg-red-100 text-red-900",
};
export type Tone = keyof typeof tones;

export const Tag = ({
  tone = "plain",
  children,
}: {
  tone?: Tone;
  children: React.ReactNode;
}) => (
  <span
    className={`inline-block shrink-0 rounded-sm px-2.5 py-1 text-[13px] leading-tight font-semibold ${tones[tone]}`}
  >
    {children}
  </span>
);

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const Initials = ({ name }: { name: string }) => (
  <span
    aria-hidden
    className="grid size-10 shrink-0 place-items-center rounded-full bg-mint text-sm font-semibold text-forest"
  >
    {initials(name)}
  </span>
);

export const IconBox = ({ icon: Icon }: { icon: LucideIcon }) => (
  <span
    aria-hidden
    className="grid size-10 shrink-0 place-items-center rounded-sm bg-sage text-forest"
  >
    <Icon className="size-5" strokeWidth={1.75} />
  </span>
);

export const ItemList = ({ children }: { children: React.ReactNode }) => (
  <ul className={`${card} divide-y divide-line px-5`}>{children}</ul>
);

/** One line in a list. With `href` or `onOpen`, the whole line opens it. */
export function Item({
  icon,
  title,
  text,
  aside,
  href,
  onOpen,
}: {
  icon?: React.ReactNode;
  title: string;
  text?: string;
  aside?: React.ReactNode;
  href?: string;
  onOpen?: () => void;
}) {
  const link =
    "group-hover:text-forest group-hover:underline after:absolute after:inset-0";
  return (
    <li className="group relative flex items-center gap-3.5 py-4">
      {icon}
      <div className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold">
            {href ? (
              <Link href={href} className={link}>
                {title}
              </Link>
            ) : onOpen ? (
              <button
                type="button"
                onClick={onOpen}
                className={`${link} text-left`}
              >
                {title}
              </button>
            ) : (
              title
            )}
          </h3>
          {text && <CutText className="text-sm text-muted">{text}</CutText>}
        </div>
        {aside && <div className="shrink-0 text-sm text-muted">{aside}</div>}
      </div>
    </li>
  );
}

export const Nothing = ({ children }: { children: React.ReactNode }) => (
  <p className={`${card} p-5 text-muted`}>{children}</p>
);
