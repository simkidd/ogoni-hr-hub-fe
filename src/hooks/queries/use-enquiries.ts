import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { enquiryApi } from "@/lib/api/enquiry.api";
import type { EnquiryFilter } from "@/interfaces/enquiry.interface";

export const useEnquiries = (filter: EnquiryFilter) =>
  useQuery({
    queryKey: ["enquiries", filter],
    queryFn: () => enquiryApi.received(filter),
    placeholderData: keepPreviousData,
  });

/** Messages to the hub itself, for admins. */
export const useHubMessages = (filter: EnquiryFilter) =>
  useQuery({
    queryKey: ["enquiries", "hub", filter],
    queryFn: () => enquiryApi.toHub(filter),
    placeholderData: keepPreviousData,
  });

/** The newest message nobody has read. `meta.total` says how many there are. */
export const useNewMessages = () =>
  useEnquiries({ status: "NEW", page: 1, limit: 1 });
