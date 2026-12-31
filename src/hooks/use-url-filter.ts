import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type Check = (value: string) => boolean;
export const oneOf =
  (values: readonly string[]): Check =>
  (value) =>
    values.includes(value);
export const isUuid: Check = (value) =>
  /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(value);

const isPage = (value: number) =>
  Number.isInteger(value) && value > 0 && value <= 100_000;

/**
 * The filter of a list, kept in the address so that a reload or a shared link shows the same thing.
 * `limit` never goes in the address. `checks` refuse wrong values that were typed there.
 * `keep` names what a reset leaves alone, such as the tab.
 */
export function useUrlFilter<Filter extends object>(
  defaults: Filter,
  checks: { [Key in keyof Filter]?: Check } = {},
  keep: (keyof Filter)[] = [],
) {
  const params = useSearchParams();
  const keys = (Object.keys(defaults) as (keyof Filter & string)[]).filter(
    (key) => key !== "limit",
  );

  const read = (query: { get: (name: string) => string | null }) => {
    const found = { ...defaults } as Record<string, unknown>;
    for (const key of keys) {
      const value = query.get(key)?.trim().slice(0, 100);
      if (!value) continue;
      if (key === "page") {
        if (isPage(Number(value))) found.page = Number(value);
      } else if (checks[key]?.(value) ?? true) found[key] = value;
    }
    return found as Filter;
  };

  const [{ filter, version }, setState] = useState(() => ({
    filter: read(params),
    version: 0,
  }));

  // A link to this same page changes the address without a change here.
  useEffect(() => {
    const address = new URLSearchParams(window.location.search);
    if (params.toString() !== address.toString()) return;
    const asked = read(address);
    setState((state) =>
      keys.every((key) => asked[key] === state.filter[key])
        ? state
        : { filter: asked, version: state.version + 1 },
    );
  }, [params]);

  const show = (next: Filter, nextVersion: number) => {
    setState({ filter: next, version: nextVersion });
    const query = new URLSearchParams(window.location.search);
    for (const key of keys) {
      if (next[key] === defaults[key] || next[key] === "") query.delete(key);
      else query.set(key, String(next[key]));
    }
    const text = query.toString();
    window.history.replaceState(
      null,
      "",
      window.location.pathname + (text && `?${text}`),
    );
  };

  const reset = () => {
    const kept = Object.fromEntries(keep.map((key) => [key, filter[key]]));
    show({ ...defaults, ...kept }, version + 1);
  };
  const isFiltered = keys.some(
    (key) =>
      key !== "page" && !keep.includes(key) && filter[key] !== defaults[key],
  );

  return {
    filter,
    /** Goes back to the first page, unless `part` has a page. */
    change: (part: Partial<Filter>) =>
      show(
        { ...filter, ...("page" in defaults && { page: 1 }), ...part },
        version,
      ),
    /** Undefined when there is nothing to reset. */
    reset: isFiltered ? reset : undefined,
    /** Use as the `key` of the filters, so they start again when the filter changes from outside. */
    version,
  };
}
