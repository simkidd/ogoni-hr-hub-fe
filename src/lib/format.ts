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
const shortDay = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
/** "Today", "Yesterday" or "18 Dec". Older than a year, it shows the year too. */
export function formatRecent(iso: string) {
  const date = new Date(iso);
  const daysAgo = daysSince(iso);
  return daysAgo === 0 ? "Today" : daysAgo === 1 ? "Yesterday" : daysAgo < 365 ? shortDay.format(date) : formatDate(iso);
}
/** "today" or "10 Dec", for the middle of a sentence. */
export const recently = (iso: string) =>
  formatRecent(iso).replace(/^(Today|Yesterday)/, (day) => day.toLowerCase());
const daysSince = (iso: string) => {
  const start = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Math.round((start(new Date()) - start(new Date(iso))) / 86_400_000);
};
/** How long something has waited: "Since today", "1 day" or "6 days". */
export function formatWait(iso: string) {
  const days = Math.max(0, daysSince(iso));
  return days === 0 ? "Since today" : `${days} ${days === 1 ? "day" : "days"}`;
}
const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });
/** "Today, 10:42" or "18 Dec, 09:15". */
export const formatMoment = (iso: string) => `${formatRecent(iso)}, ${time.format(new Date(iso))}`;
const longDay = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });
/** "Wednesday 30 December", for the head of a dashboard. */
export const today = () => longDay.format(new Date());
export function greeting() {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}
/** "1 line" or "3 lines". */
export const countOf = (n: number, one: string, many = `${one}s`) => `${formatNumber(n)} ${n === 1 ? one : many}`;
export const years = (n: number) => countOf(n, "year");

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
/** What to send for each document. */
export const documentHints: Record<DocumentType, string> = {
  NATIONAL_ID: "A clear picture or scan of your ID.",
  CERTIFICATE: "A training or trade certificate.",
  BUSINESS_PROPOSAL:
    "What you do, what you will buy and how it will help. One or two pages is enough.",
  PROOF_OF_BUSINESS: "Something that shows your work is real and running.",
  EQUIPMENT_QUOTE:
    "The price from the seller, with their name and phone number.",
  SALES_RECORDS: "Your sales book, receipts or bank statement.",
  OTHER: "Any other document the programme asks for.",
};
export const fundingDeadline = ({ status, closesAt }: FundingProgramme) =>
  status !== "OPEN" ? fundingStatuses[status].toLowerCase() : closesAt ? `closes ${formatDate(closesAt)}` : "open all year";
