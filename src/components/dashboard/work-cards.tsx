import { ChevronRight } from "lucide-react";
import Link from "next/link";

export interface WorkCard {
  label: string;
  count: number;
  text: string;
  href: string;
}

/** What is waiting, most important first. The first card with something in it is gold. */
export function WorkCards({ cards }: { cards: WorkCard[] }) {
  const urgent = cards.find((card) => card.count > 0);
  return (
    <ul className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-3.5">
      {cards.map((card) => {
        const now = card === urgent;
        return (
          <li key={card.label}>
            <Link
              href={card.href}
              className={`relative grid h-full content-start gap-0.5 rounded border p-4 transition-colors sm:px-4.5 ${now ? "border-gold bg-gold hover:bg-[#c99a37]" : "border-rule bg-white hover:border-forest"}`}
            >
              <span className="font-semibold">{card.label}</span>
              <span className="font-display text-[33px] leading-tight font-bold tracking-[-0.02em]">
                {card.count}
              </span>
              <span className={`text-sm sm:pr-6 ${now ? "" : "text-muted"}`}>
                {card.text}
              </span>
              <ChevronRight
                aria-hidden
                className="absolute right-3.5 bottom-4 size-5 max-sm:hidden"
                strokeWidth={1.75}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
