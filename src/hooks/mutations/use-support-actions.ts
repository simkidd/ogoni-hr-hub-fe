import { toast } from "sonner";
import { enquiryApi } from "@/lib/api/enquiry.api";
import { mentorshipApi } from "@/lib/api/mentorship.api";
import { savedItemApi } from "@/lib/api/saved-item.api";
import { scholarshipApi } from "@/lib/api/scholarship.api";
import { trainingApi } from "@/lib/api/training.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

export const useMarkEnquiry = () =>
  useRefreshingMutation(enquiryApi.mark, "enquiries");
/** Shows its own message, because the row that asked for it is gone by then. */
export const useRemoveSaved = () =>
  useRefreshingMutation(async (id: string) => {
    await savedItemApi.remove(id);
    toast.success("Removed from your saved list.");
  }, "saved-items");
export const useApplyForTraining = () =>
  useRefreshingMutation(trainingApi.apply, "training");
export const useWithdrawTraining = () =>
  useRefreshingMutation(trainingApi.withdraw, "training");
export const useApplyForScholarship = () =>
  useRefreshingMutation(scholarshipApi.apply, "scholarships");
export const useWithdrawScholarship = () =>
  useRefreshingMutation(scholarshipApi.withdraw, "scholarships");
export const useAskMentor = () =>
  useRefreshingMutation(mentorshipApi.ask, "mentorship");
export const useAnswerRequest = () =>
  useRefreshingMutation(mentorshipApi.answer, "mentorship");
export const useSaveMentorProfile = () =>
  useRefreshingMutation(mentorshipApi.saveProfile, "mentorship");
