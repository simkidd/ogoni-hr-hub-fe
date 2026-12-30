import { api } from "@/lib/api-client";
import type { Training } from "@/interfaces/training.interface";

export const trainingApi = {
  /** Open courses, and how many mentors are taking requests. */
  support: async () => {
    const [training, mentors] = await Promise.all([
      api.page<Training>("/training", { limit: 3 }),
      api.page("/mentorship/mentors", { limit: 1 }),
    ]);
    return { training: training.items, mentors: mentors.meta.total };
  },
};
