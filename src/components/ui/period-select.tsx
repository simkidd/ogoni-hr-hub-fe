"use client";
import { useState } from "react";
import { allTime, periods, todayInNigeria, type Period } from "@/lib/period";
import { filterControl } from "./list-filters";

const CUSTOM = "custom";

/** Chooses a period from a list, or two dates. Goes inside `ListFilters`. */
export function PeriodSelect({
  value,
  onChange,
}: {
  value: Period;
  onChange: (period: Period) => void;
}) {
  const [picked, setPicked] = useState("");
  const matches = (key: string) =>
    key in periods &&
    !value.to &&
    periods[key as keyof typeof periods].from() === value.from;
  // After a reload only the dates are known. Two periods can start on the same day, so what was picked comes first.
  const choice =
    picked === CUSTOM || matches(picked)
      ? picked
      : value.from || value.to
        ? (Object.keys(periods).find(matches) ?? CUSTOM)
        : "";
  const dates = [
    { name: "from", label: "From", min: undefined, max: value.to },
    { name: "to", label: "To", min: value.from, max: undefined },
  ] as const;
  return (
    <>
      <select
        aria-label="Period"
        value={choice}
        onChange={(e) => {
          const next = e.target.value;
          setPicked(next);
          // The dates start as they were, so nothing changes until one is picked.
          if (next !== CUSTOM)
            onChange(
              next
                ? { from: periods[next as keyof typeof periods].from(), to: "" }
                : allTime,
            );
        }}
        className={`${filterControl} min-w-36 max-sm:flex-1`}
      >
        <option value="">All time</option>
        {Object.entries(periods).map(([key, { label }]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
        <option value={CUSTOM}>Choose dates</option>
      </select>
      {choice === CUSTOM &&
        dates.map(({ name, label, min, max }) => (
          <label
            key={name}
            className="flex items-center gap-2 text-sm font-medium max-sm:flex-1 max-sm:basis-full"
          >
            <span className="max-sm:w-10">{label}</span>
            <input
              type="date"
              defaultValue={value[name]}
              min={min || "2020-01-01"}
              max={max || todayInNigeria()}
              // A half-typed or impossible date changes nothing and gets a red border.
              onChange={(e) =>
                e.target.validity.valid &&
                onChange({ ...value, [name]: e.target.value })
              }
              className={`${filterControl} font-normal invalid:border-red-700 max-sm:flex-1`}
            />
          </label>
        ))}
    </>
  );
}
