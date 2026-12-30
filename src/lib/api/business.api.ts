import { api } from "@/lib/api-client";
import type {
  BusinessInput,
  MyBusiness,
} from "@/interfaces/business.interface";

export const businessApi = {
  mine: () => api.get<MyBusiness[]>("/businesses/mine"),
  create: (input: BusinessInput) => api.post<MyBusiness>("/businesses", input),
};
