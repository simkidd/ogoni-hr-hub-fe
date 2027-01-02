import { toast } from "sonner";
import { enquiryApi } from "@/lib/api/enquiry.api";
import { mentorshipApi } from "@/lib/api/mentorship.api";
import { publicActionsApi } from "@/lib/api/public-actions.api";
import { savedItemApi } from "@/lib/api/saved-item.api";
import { scholarshipApi } from "@/lib/api/scholarship.api";
import { trainingApi } from "@/lib/api/training.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

/** Shows its own message, because a list of new messages drops the one that was marked. */
export const useMarkEnquiry = () =>
  useRefreshingMutation(
    async (input: Parameters<typeof enquiryApi.mark>[0]) => {
      await enquiryApi.mark(input);
      toast.success("Message updated.");
    },
    "enquiries",
    "waiting-work",
  );
/** Shows its own message, because the row that asked for it is gone by then. */
export const useRemoveSaved = () =>
  useRefreshingMutation(async (id: string) => {
    await savedItemApi.remove(id);
    toast.success("Removed from your saved list.");
  }, "saved-items");
export const useSavePerson = () =>
  useRefreshingMutation(async (personId: string) => {
    await publicActionsApi.save({ personId });
    toast.success("Person saved.");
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

type Answer = Parameters<typeof mentorshipApi.answer>[0];
const answered: Record<Answer["status"], (name: string) => string> = {
  ACCEPTED: (name) =>
    `Accepted. You and ${name} can now see each other's phone and email.`,
  DECLINED: () => "Request declined.",
  ENDED: (name) => `Mentoring with ${name} has ended.`,
};
/** Shows its own message, because the row that asked for it can be gone by then. */
export const useAnswerRequest = () =>
  useRefreshingMutation(
    async ({ name, ...answer }: Answer & { name: string }) => {
      await mentorshipApi.answer(answer);
      toast.success(answered[answer.status](name));
    },
    "mentorship",
  );
export const useSaveMentorProfile = () =>
  useRefreshingMutation(mentorshipApi.saveProfile, "mentorship");
