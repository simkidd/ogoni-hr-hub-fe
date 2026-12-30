import { api } from "@/lib/api-client";
import type {
  EnquiryInput,
  SaveTarget,
} from "@/interfaces/public-actions.interface";

/** What visitors and members can do from the public pages. */
export const publicActionsApi = {
  sendEnquiry: (input: EnquiryInput) => api.post("/enquiries", input),
  applyForJob: (jobId: string) => api.post(`/jobs/${jobId}/applications`),
  save: (target: SaveTarget) => api.post("/saved-items", target),
};
