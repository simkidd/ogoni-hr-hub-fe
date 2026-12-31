import { api } from "@/lib/api-client";
import type { SavedItem } from "@/interfaces/saved-item.interface";

export const savedItemApi = {
  list: () => api.get<SavedItem[]>("/saved-items"),
  remove: (id: string) => api.delete(`/saved-items/${id}`),
};
