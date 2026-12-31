import Image from "next/image";
import Link from "next/link";

/** The symbol and name, linked to the home page. `onDark` is for green or black backgrounds, and `symbolOnly` leaves out the name. */
export const Logo = ({
  onDark = false,
  symbolOnly = false,
}: {
  onDark?: boolean;
  symbolOnly?: boolean;
}) => (
  <Link
    href="/"
    aria-label={symbolOnly ? "OGONI HR HUB" : undefined}
    className={`inline-flex items-center gap-2 font-display text-lg font-bold tracking-[-0.03em] whitespace-nowrap ${onDark ? "text-white" : "text-forest"}`}
  >
    {/* The file has empty space around the symbol, so it is enlarged inside a smaller box. */}
    <span
      className={`grid size-11 shrink-0 place-items-center overflow-hidden ${onDark ? "rounded-full bg-white" : "-ml-1"}`}
    >
      <Image
        src="/logos/ogoni-hr-logo.png"
        alt=""
        width={48}
        height={48}
        loading="eager"
        className={`max-w-none ${onDark ? "size-10" : "size-12"}`}
      />
    </span>
    {!symbolOnly && "OGONI HR HUB"}
  </Link>
);
