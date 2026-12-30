export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** Reads one filter from the URL. With `allowed`, anything not on the list is ignored. */
export function readParam(params: Awaited<SearchParams>, name: string, allowed?: readonly string[]) {
  const raw = params[name];
  const value = (Array.isArray(raw) ? raw[0] : raw)?.trim() ?? "";
  return allowed && !allowed.includes(value) ? "" : value;
}

export const readPage = (params: Awaited<SearchParams>) => {
  const page = Number(readParam(params, "page"));
  return Number.isInteger(page) && page > 0 && page <= 100_000 ? page : 1;
};

export const asOptions = (values: string[]) => values.map((v) => ({ value: v, label: v }));
