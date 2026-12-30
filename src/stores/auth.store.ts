import { create } from "zustand";

// The access token is held in memory only. User data belongs in TanStack Query.
interface AuthState {
  accessToken: string | null;
  setAccessToken: (t: string | null) => void;
}
export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  setAccessToken: (accessToken) => set({ accessToken }),
}));
