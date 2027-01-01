import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PageMeta } from "@/lib/api-response";
import { countOf, formatNumber } from "@/lib/format";
import { Tooltip } from "@/components/ui/tooltip";

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** The first and last page and the ones around `page`; "gap" is for pages left out. Always seven places, so the buttons stay still. */
function placesFor(page: number, last: number): (number | "gap")[] {
  if (last <= 7) return range(1, last);
  if (page <= 4) return [...range(1, 5), "gap", last];
  if (page >= last - 3) return [1, "gap", ...range(last - 4, last)];
  return [1, "gap", page - 1, page, page + 1, "gap", last];
}

const button =
  "grid h-10 min-w-10 place-items-center rounded px-1.5 text-sm font-medium tabular-nums";
const arrow = `${button} hover:bg-sage disabled:pointer-events-none disabled:opacity-35 max-sm:border max-sm:border-[#aeb7ae]`;
const strong = "font-semibold text-ink";

/** Which records are shown, with buttons for the other pages. Goes under a table or list. */
export function PageButtons({
  meta: { page, limit, total, totalPages },
  onPage,
}: {
  meta: PageMeta;
  onPage: (page: number) => void;
}) {
  if (totalPages <= 1)
    return (
      <p className="px-4 py-3 text-sm text-muted sm:px-4.5">
        {countOf(total, "record")}
      </p>
    );
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 pr-3 pl-4 sm:pl-4.5">
      <p className="text-sm text-muted tabular-nums">
        <span className={strong}>
          {formatNumber((page - 1) * limit + 1)}–
          {formatNumber(Math.min(page * limit, total))}
        </span>{" "}
        of {formatNumber(total)}
      </p>
      <nav aria-label="Pages" className="flex items-center gap-1">
        <Tooltip text="Previous page">
          <button
            type="button"
            aria-label="Previous page"
            disabled={page <= 1}
            onClick={() => onPage(page - 1)}
            className={arrow}
          >
            <ChevronLeft aria-hidden className="size-4.5" />
          </button>
        </Tooltip>
        <span className="px-2 text-sm text-muted tabular-nums sm:hidden">
          <span className={strong}>{page}</span> / {totalPages}
        </span>
        {placesFor(page, totalPages).map((place, i) =>
          place === "gap" ? (
            <span
              key={`gap${i}`}
              aria-hidden
              className="w-10 text-center text-sm text-muted max-sm:hidden"
            >
              …
            </span>
          ) : (
            <button
              key={place}
              type="button"
              aria-label={`Page ${place}`}
              aria-current={place === page ? "page" : undefined}
              onClick={() => place !== page && onPage(place)}
              className={`${button} max-sm:hidden ${place === page ? "bg-forest font-semibold text-white" : "hover:bg-sage"}`}
            >
              {place}
            </button>
          ),
        )}
        <Tooltip text="Next page">
          <button
            type="button"
            aria-label="Next page"
            disabled={page >= totalPages}
            onClick={() => onPage(page + 1)}
            className={arrow}
          >
            <ChevronRight aria-hidden className="size-4.5" />
          </button>
        </Tooltip>
      </nav>
    </div>
  );
}
