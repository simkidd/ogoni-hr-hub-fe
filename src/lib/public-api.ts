import { connection } from "next/server";
import { API_BASE_URL } from "./api-config";
import type { ApiResponse, PageMeta } from "./api-response";

type Params = Record<string, string | number | undefined>;

async function request(path: string, params: Params = {}) {
  await connection(); // so a build does not need the API to be running
  const query = new URLSearchParams(
    Object.entries(params).flatMap(([k, v]) => (v ? [[k, String(v)]] : [])),
  ).toString();
  return fetch(`${API_BASE_URL}${path}${query ? `?${query}` : ""}`, {
    // Always fresh, so a profile someone hides is gone at once.
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
}

async function read<T>(res: Response) {
  if (!res.ok)
    throw new Error(
      `The API answered ${res.status} for ${new URL(res.url).pathname}`,
    );
  return (await res.json()) as ApiResponse<T>;
}

/** For server components on public pages. Signed-in pages use `api` from `api-client.ts` in the browser. */
export const publicApi = {
  get: async <T>(path: string, params?: Params) =>
    (await read<T>(await request(path, params))).data,

  page: async <T>(path: string, params?: Params) => {
    const { data, meta } = await read<T[]>(await request(path, params));
    return { items: data, meta: meta as PageMeta };
  },

  /** Null when there is no such record, or the id in the address is not valid. */
  find: async <T>(path: string, id: string) => {
    const res = await request(`${path}/${encodeURIComponent(id)}`);
    return res.status === 404 || res.status === 400
      ? null
      : (await read<T>(res)).data;
  },
};
