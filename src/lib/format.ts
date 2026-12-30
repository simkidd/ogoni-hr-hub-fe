import type { DocumentType } from "@/interfaces/document.interface";
import type { FundingProgramme } from "@/interfaces/funding.interface";
import type { Job } from "@/interfaces/job.interface";
import type { Place } from "@/interfaces/location.interface";
import type { Availability } from "@/interfaces/talent.interface";

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0, currencyDisplay: "narrowSymbol" });
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const formatNaira = (amount: number) => naira.format(amount);
export const formatNumber = (n: number) => n.toLocaleString("en-NG");
export const formatDate = (iso: string) => day.format(new Date(iso));
export const years = (n: number) => `${n} ${n === 1 ? "year" : "years"}`;

/** "Bori, Khana", or an empty text when the place is not known. */
export const placeOf = ({ community, lga }: Place) => [community, lga].filter(Boolean).join(", ");
/** Joins the parts that are known. */
export const joined = (separator: string, ...parts: (string | null | undefined | false)[]) => parts.filter(Boolean).join(separator);

export const jobTypes: Record<Job["type"], string> = { FULL_TIME: "Full-time", PART_TIME: "Part-time", CONTRACT: "Contract", APPRENTICESHIP: "Apprenticeship" };
export const fundingTypes: Record<FundingProgramme["type"], string> = { GRANT: "Grant", LOAN: "Loan" };
export const fundingStatuses: Record<FundingProgramme["status"], string> = { OPEN: "Open", PAUSED: "Paused", CLOSED: "Closed" };
export const availabilities: Record<Availability, string> = { AVAILABLE: "Available now", OPEN_TO_OFFERS: "Open to offers", BUSY: "Busy" };

export function jobPay({ payMin, payMax, payPeriod }: Job) {
  const amounts = [...new Set([payMin, payMax])].flatMap((n) => (n === null ? [] : [formatNaira(n)]));
  return amounts.length ? `${amounts.join(" to ")}${payPeriod ? ` per ${payPeriod.toLowerCase()}` : ""}` : "To be agreed";
}
export const jobDeadline = ({ closesAt }: Job) => (closesAt ? formatDate(closesAt) : "Open until filled");
export const documentTypes: Record<DocumentType, string> = { NATIONAL_ID: "National ID", CERTIFICATE: "Certificate", BUSINESS_PROPOSAL: "Business proposal", PROOF_OF_BUSINESS: "Proof of business", EQUIPMENT_QUOTE: "Equipment quote", SALES_RECORDS: "Sales records", OTHER: "Other document" };
export const fundingDeadline = ({ status, closesAt }: FundingProgramme) =>
  status !== "OPEN" ? fundingStatuses[status].toLowerCase() : closesAt ? `closes ${formatDate(closesAt)}` : "open all year";
