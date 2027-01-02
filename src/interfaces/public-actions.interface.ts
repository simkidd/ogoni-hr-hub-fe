/** Who an enquiry is for. */
export type EnquiryTarget = { businessId: string } | { recipientId: string };
/** Without a target it goes to the hub itself. */
export type EnquiryInput = (EnquiryTarget | object) & {
  name: string;
  email: string;
  message: string;
};

export type SaveTarget = { jobId: string } | { personId: string };
