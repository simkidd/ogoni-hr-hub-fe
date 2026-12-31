import axios, { type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/stores/auth.store";
import { BROWSER_API_URL } from "./api-config";
import { toApiError } from "./api-error";
import type { ApiResponse, PageMeta } from "./api-response";
import { refreshSession } from "./session";

export const apiClient = axios.create({
  baseURL: BROWSER_API_URL,
  withCredentials: true, // sends the httpOnly refresh cookie
  timeout: 15_000,
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const authPages = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify",
  "/admin/login",
  "/admin/join",
  "/admin/forgot-password",
  "/admin/reset-password",
];

/** Pages for signing in, for members and staff. `/admin/verify` is not one: officers review people there. */
export const isAuthPage = (pathname: string) =>
  authPages.some(
    (page) => pathname === page || pathname.startsWith(`${page}/`),
  );

// When the access token has expired, refresh once and repeat the request.
// Not on the sign-in pages: there a 401 is only an error to show.
apiClient.interceptors.response.use(
  (r) => r,
  async (e) => {
    const config = axios.isAxiosError(e)
      ? (e.config as
          (InternalAxiosRequestConfig & { retried?: boolean }) | undefined)
      : undefined;
    const expired =
      axios.isAxiosError(e) &&
      e.response?.status === 401 &&
      config &&
      !config.retried &&
      !isAuthPage(window.location.pathname) &&
      (config.url === "/auth/me" || !config.url?.startsWith("/auth/"));
    if (expired && (await refreshSession()))
      return apiClient({
        ...config,
        retried: true,
      } as InternalAxiosRequestConfig);
    throw toApiError(e);
  },
);

/** Calls the API and returns only `data`. */
export const api = {
  get: async <T>(url: string, params?: object) =>
    (await apiClient.get<ApiResponse<T>>(url, { params })).data.data,
  page: async <T>(url: string, params?: object) => {
    const { data, meta } = (
      await apiClient.get<ApiResponse<T[]>>(url, { params })
    ).data;
    return { items: data, meta: meta as PageMeta };
  },
  post: async <T>(url: string, body: object = {}) =>
    (await apiClient.post<ApiResponse<T>>(url, body)).data.data,
  /** Sends a file. Slow phones need longer than other requests. */
  upload: async <T>(url: string, form: FormData) =>
    (await apiClient.post<ApiResponse<T>>(url, form, { timeout: 120_000 })).data
      .data,
  put: async <T>(url: string, body: object) =>
    (await apiClient.put<ApiResponse<T>>(url, body)).data.data,
  patch: async <T>(url: string, body: object) =>
    (await apiClient.patch<ApiResponse<T>>(url, body)).data.data,
  delete: async <T>(url: string) =>
    (await apiClient.delete<ApiResponse<T>>(url)).data.data,
};
