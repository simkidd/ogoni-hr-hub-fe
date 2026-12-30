import { apiClient } from "@/lib/api-client";
import type {
  AccountType,
  AuthResult,
  CurrentUser,
  LoginInput,
  RegisterInput,
} from "@/interfaces/auth.interface";
import type { ApiResponse } from "@/lib/api-response";

export const accountTypes = [
  "ARTISAN",
  "PROFESSIONAL",
  "ENTREPRENEUR",
  "EMPLOYER",
  "DIASPORA",
] as const satisfies readonly AccountType[];

export const authApi = {
  register: async (input: RegisterInput) =>
    (await apiClient.post<ApiResponse<AuthResult>>("/auth/register", input))
      .data.data,
  login: async (input: LoginInput) =>
    (await apiClient.post<ApiResponse<AuthResult>>("/auth/login", input)).data
      .data,
  staffLogin: async (input: LoginInput) =>
    (await apiClient.post<ApiResponse<AuthResult>>("/auth/staff/login", input))
      .data.data,
  me: async () =>
    (await apiClient.get<ApiResponse<CurrentUser>>("/auth/me")).data.data,
  logout: async () => {
    await apiClient.post("/auth/logout");
  },
};
