import { useMutation } from "@tanstack/react-query";
import { publicActionsApi } from "@/lib/api/public-actions.api";

export const useSendEnquiry = () =>
  useMutation({ mutationFn: publicActionsApi.sendEnquiry });
