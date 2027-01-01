"use client";
import { RotateCcw, Search as SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/use-debounce";
import { Tooltip } from "@/components/ui/tooltip";

export const filterControl =
  "min-h-10 rounded border border-[#aeb7ae] bg-white px-3 text-sm";

export interface ListSelect {
  /** Also the choice that shows everything. */
  label: string;
  value: string;
  options: [value: string, label: string][];
  onChange: (value: string) => void;
}

interface Search {
  label: string;
  value: string;
  onSearch: (q: string) => void;
}

/** Searches when the person stops typing. Enter searches at once. */
function SearchBox({ label, value, onSearch }: Search) {
  const [text, setText] = useState(value);
  const typed = text.trim();
  const settled = useDebounce(typed);
  useEffect(() => {
    if (settled === typed && typed !== value) onSearch(typed);
  });
  return (
    <form
      role="search"
      className="relative w-full sm:w-80"
      onSubmit={(e) => {
        e.preventDefault();
        if (typed !== value) onSearch(typed);
      }}
    >
      <SearchIcon
        aria-hidden
        className="pointer-events-none absolute top-3 left-3 size-4 text-muted"
      />
      <input
        type="search"
        maxLength={100}
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label={label}
        placeholder={label}
        className={`${filterControl} w-full pl-9`}
      />
    </form>
  );
}

/** Search and filters above a table. */
export function ListFilters({
  search,
  selects = [],
  onReset,
  children,
}: {
  search?: Search;
  selects?: ListSelect[];
  /** Shows the reset button. Leave it out when nothing is filtered. */
  onReset?: () => void;
  /** Other filters, after the lists. */
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {search && <SearchBox {...search} />}
      {selects.map(({ label, value, options, onChange }) => (
        <select
          key={label}
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${filterControl} min-w-36 max-sm:flex-1`}
        >
          <option value="">{label}</option>
          {options.map(([option, text]) => (
            <option key={option} value={option}>
              {text}
            </option>
          ))}
        </select>
      ))}
      {children}
      {onReset && (
        <Tooltip text="Reset filters">
          <button
            type="button"
            onClick={onReset}
            aria-label="Reset filters"
            className="grid size-10 place-items-center rounded border border-[#aeb7ae] bg-white text-muted hover:border-forest hover:text-forest"
          >
            <RotateCcw aria-hidden className="size-4.5" strokeWidth={1.75} />
          </button>
        </Tooltip>
      )}
    </div>
  );
}
