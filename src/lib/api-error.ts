import axios from "axios";
import type { ApiErrorResponse } from "./api-response";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly code = "UNKNOWN",
    readonly status?: number,
    readonly details?: string[],
  ) {
    super(message);
  }
}

export function toApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const body = error.response?.data as Partial<ApiErrorResponse> | undefined;
    if (body?.error && body.message)
      return new ApiError(
        // The reasons say more than the general validation message.
        body.error.details?.join(". ") || body.message,
        body.error.code,
        error.response?.status,
        body.error.details,
      );
    // The host answered instead of our API, for example while it restarts.
    if (error.response)
      return new ApiError(
        "The server is not available right now. Try again in a moment.",
        "UNAVAILABLE",
        error.response.status,
      );
    return new ApiError(
      "Cannot reach the server. Check your connection and try again.",
      "NETWORK",
    );
  }
  return new ApiError("Something went wrong. Try again.");
}
