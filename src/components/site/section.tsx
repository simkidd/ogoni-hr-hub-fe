import Link from "next/link";

const tones = {
  paper: "bg-paper",
  white: "bg-white",
  sage: "bg-sage",
  forest: "on-dark bg-forest text-white",
  ink: "on-dark bg-ink text-white",
};
export type Tone = keyof typeof tones;

/** Keeps content on the same left and right edges across the site. */
export const container = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-16";
export const heading =
  "font-display text-3xl leading-tight font-semibold tracking-[-0.02em] sm:text-[40px]";
export const textLink =
  "font-semibold text-forest underline underline-offset-2 hover:decoration-2";

export function Section({
  tone = "paper",
  className = "",
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`${tones[tone]} py-14 lg:py-[88px]`}>
      <div className={`${container} ${className}`}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  title,
  href,
  linkLabel,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <h2 className={heading}>{title}</h2>
      {href && (
        <Link href={href} className={textLink}>
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export function PageBanner({ title, intro }: { title: string; intro: string }) {
  return (
    <div className={`${tones.forest} py-12 lg:py-16`}>
      <div className={container}>
        <h1 className="font-display text-4xl leading-[1.1] font-bold tracking-[-0.03em] sm:text-[52px]">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-white/85">{intro}</p>
      </div>
    </div>
  );
}

/** Main content on the left, facts and actions on the right. */
export const detailGrid = "grid items-start gap-10 lg:grid-cols-[1.37fr_1fr]";

export function TextBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-[28px] font-semibold tracking-[-0.02em]">
        {title}
      </h2>
      <div className="mt-1 text-[17px] leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}
