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
        body.message,
        body.error.code,
        error.response?.status,
        body.error.details,
      );
    return new ApiError(
      "Cannot reach the server. Check your connection and try again.",
      "NETWORK",
    );
  }
  return new ApiError("Something went wrong. Try again.");
}
