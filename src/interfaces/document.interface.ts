import type { Verification } from "@/interfaces/verification.interface";

export type DocumentType =
  | "NATIONAL_ID"
  | "CERTIFICATE"
  | "BUSINESS_PROPOSAL"
  | "PROOF_OF_BUSINESS"
  | "EQUIPMENT_QUOTE"
  | "SALES_RECORDS"
  | "OTHER";

/** A file this person sent. */
export interface MyDocument {
  id: string;
  type: DocumentType;
  fileName: string;
  sizeBytes: number;
  status: Verification;
  businessId: string | null;
  fundingApplicationId: string | null;
  createdAt: string;
}
