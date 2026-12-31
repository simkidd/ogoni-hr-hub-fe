import { api } from "@/lib/api-client";
import type { Enquiry, EnquiryFilter } from "@/interfaces/enquiry.interface";

export const enquiryApi = {
  /** Newest first. */
  received: ({ status, ...rest }: EnquiryFilter) =>
    api.page<Enquiry>("/enquiries/mine", {
      ...rest,
      status: status || undefined,
    }),
  mark: ({ id, status }: { id: string; status: "READ" | "REPLIED" }) =>
    api.patch(`/enquiries/${id}`, { status }),
};
