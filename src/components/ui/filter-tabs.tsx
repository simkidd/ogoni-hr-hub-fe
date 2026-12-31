"use client";
import { useEffect, useRef } from "react";

/** Shows one kind of record at a time, with how many there are of each. */
export function FilterTabs<Value extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: { value: Value; label: string; count?: number }[];
  value: Value;
  onChange: (value: Value) => void;
}) {
  const group = useRef<HTMLDivElement>(null);
  // On phones the row scrolls sideways, so the chosen tab could be cut off. Again when the numbers arrive.
  const counts = tabs.map((tab) => tab.count).join();
  useEffect(() => {
    const row = group.current;
    const chosen = row?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (!row || !chosen) return;
    const { left, right } = row.getBoundingClientRect();
    const tab = chosen.getBoundingClientRect();
    if (tab.right > right) row.scrollLeft += tab.right - right;
    else if (tab.left < left) row.scrollLeft += tab.left - left;
  }, [value, counts]);
  return (
    <div
      ref={group}
      role="group"
      aria-label="Show"
      className="no-scrollbar flex gap-6 overflow-x-auto border-b border-rule"
    >
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          aria-pressed={tab.value === value}
          onClick={() => onChange(tab.value)}
          className="flex min-h-11 shrink-0 items-center gap-1.5 border-b-3 border-transparent text-[15px] font-medium text-muted -outline-offset-3 hover:text-ink aria-pressed:border-gold aria-pressed:font-semibold aria-pressed:text-forest"
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className="rounded-full bg-sage px-2 py-0.5 text-xs font-semibold text-ink">
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
