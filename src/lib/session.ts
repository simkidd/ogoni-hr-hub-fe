import axios from "axios";
import { useAuthStore } from "@/stores/auth.store";
import { API_BASE_URL } from "./api-config";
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
      `${API_BASE_URL}/auth/refresh`,
      null,
      { withCredentials: true, timeout: 15_000 },
    );
    useAuthStore.getState().setAccessToken(res.data.data.accessToken);
  } catch (e) {
    const error = toApiError(e);
    if (error.status !== 401) throw error; // offline or rate limited: not the same as signed out
    // Keep a token that arrived from a login while this request was running.
    if (useAuthStore.getState().accessToken === before)
      useAuthStore.getState().setAccessToken(null);
  }
  return useAuthStore.getState().accessToken;
}
