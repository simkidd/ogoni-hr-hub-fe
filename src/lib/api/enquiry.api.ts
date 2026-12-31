import { api } from "@/lib/api-client";
import type { Enquiry } from "@/interfaces/enquiry.interface";

export const enquiryApi = {
  /** Newest first. */
  received: (page: number, limit: number) =>
    api.page<Enquiry>("/enquiries/mine", { page, limit }),
  mark: ({ id, status }: { id: string; status: "READ" | "REPLIED" }) =>
    api.patch(`/enquiries/${id}`, { status }),
};
