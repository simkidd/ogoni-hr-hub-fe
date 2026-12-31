import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { enquiryApi } from "@/lib/api/enquiry.api";

export const useEnquiries = (page = 1, limit = 10) =>
  useQuery({
    queryKey: ["enquiries", page, limit],
    queryFn: () => enquiryApi.received(page, limit),
    placeholderData: keepPreviousData,
  });
