/** A message from a customer or another member. */
export interface Enquiry {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  status: "NEW" | "READ" | "REPLIED";
  createdAt: string;
  /** Null when it was sent to the person, not to a business. */
  business: { id: string; name: string } | null;
}

/** An empty status means all of them. */
export interface EnquiryFilter {
  status: Enquiry["status"] | "";
  page: number;
  /** Messages on one page. The API takes 50 at most. */
  limit: number;
}
