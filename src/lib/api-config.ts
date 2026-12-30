/** The backend's address. Only for code that runs on the server. */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1";

/** What the browser calls: this site, which passes it on (`app/api/v1`). */
export const BROWSER_API_URL = "/api/v1";
