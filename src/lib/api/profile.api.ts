import { api } from "@/lib/api-client";
import type {
  MyProfile,
  PersonalInput,
  WorkInput,
} from "@/interfaces/profile.interface";
import type { Lga } from "@/interfaces/location.interface";

export const profileApi = {
  mine: () => api.get<MyProfile>("/profiles/me"),
  savePersonal: (input: PersonalInput) =>
    api.put<MyProfile>("/profiles/me/personal", input),
  saveWork: (input: WorkInput) =>
    api.put<MyProfile>("/profiles/me/work", input),
  locations: () => api.get<Lga[]>("/locations"),
};
