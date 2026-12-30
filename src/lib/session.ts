import axios from "axios";
import { useAuthStore } from "@/stores/auth.store";
import { needsSignIn } from "./access";
import { BROWSER_API_URL } from "./api-config";
import { toApiError } from "./api-error";
import type { ApiResponse } from "./api-response";

let inFlight: Promise<string | null> | null = null;

/** Swaps the refresh cookie for a new access token. Returns null when nobody is signed in. Simultaneous calls share one request. */
export function refreshSession(): Promise<string | null> {
  inFlight ??= requestToken().finally(() => {
    inFlight = null;
  });
  return inFlight;
}

async function requestToken(): Promise<string | null> {
  const before = useAuthStore.getState().accessToken;
  try {
    const res = await axios.post<ApiResponse<{ accessToken: string }>>(
      `${BROWSER_API_URL}/auth/refresh`,
      null,
      { withCredentials: true, timeout: 15_000 },
    );
    useAuthStore.getState().setAccessToken(res.data.data.accessToken);
  } catch (e) {
    const error = toApiError(e);
    if (error.status !== 401) throw error; // offline or rate limited: not the same as signed out
    // Keep a token that arrived from a login while this request was running.
    if (useAuthStore.getState().accessToken === before) {
      useAuthStore.getState().setAccessToken(null);
      // The session ended while a signed-in page was in use. The API has cleared the cookies,
      // so on reload proxy.ts opens the right login and brings the person back here afterwards.
      if (before && needsSignIn(window.location.pathname)) {
        window.location.reload();
        return new Promise(() => {}); // no error message while the page is leaving
      }
    }
  }
  return useAuthStore.getState().accessToken;
}
