import { z } from "zod";

export const text = (max: number, message: string) =>
  z.string().trim().min(1, message).max(max, `Use ${max} characters or less.`);

/** A whole number that may be left empty. Spaces, commas and ₦ are ignored. */
export const optionalNumber = (max: number, message: string) =>
  z
    .string()
    .transform((s) => {
      const digits = s.replace(/[\s,₦]/g, "");
      return digits ? Number(digits) : null;
    })
    .refine(
      (n) => n === null || (Number.isInteger(n) && n >= 1 && n <= max),
      message,
    );

/** The last day counts until midnight in Nigeria. */
export const lastDay = z
  .string()
  .transform((day) => (day ? `${day}T22:59:59.000Z` : null));
