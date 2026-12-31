import { verificationApi } from "@/lib/api/verification.api";
import { useRefreshingMutation } from "./use-refreshing-mutation";

export const useReviewVerification = () =>
  useRefreshingMutation(
    verificationApi.review,
    "verifications",
    "records",
    "people",
    "businesses",
    "employers",
    "centres",
    "waiting-work",
    "report-summary",
    "activity",
  );
