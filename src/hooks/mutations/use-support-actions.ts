import { enquiryApi } from "@/lib/api/enquiry.api";
import { mentorshipApi } from "@/lib/api/mentorship.api";
import { savedItemApi } from "@/lib/api/saved-item.api";
import { trainingApi } from "@/lib/api/training.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

export const useMarkEnquiry = () =>
  useRefreshingMutation(enquiryApi.mark, "enquiries");
export const useRemoveSaved = () =>
  useRefreshingMutation(savedItemApi.remove, "saved-items");
export const useApplyForTraining = () =>
  useRefreshingMutation(trainingApi.apply, "training");
export const useWithdrawTraining = () =>
  useRefreshingMutation(trainingApi.withdraw, "training");
export const useAskMentor = () =>
  useRefreshingMutation(mentorshipApi.ask, "mentorship");
