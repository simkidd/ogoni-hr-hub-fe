/** Who an enquiry is for. */
export type EnquiryTarget = { businessId: string } | { recipientId: string };
export type EnquiryInput = EnquiryTarget & {
  name: string;
  email: string;
  message: string;
};

export type SaveTarget = { jobId: string } | { personId: string };
