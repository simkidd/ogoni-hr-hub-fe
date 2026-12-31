import { z } from "zod";

/** Spaces and dashes are fine. The API accepts the same numbers. */
export const phoneNumber = z
  .string()
  .transform((s) => s.replace(/[\s().-]/g, ""))
  .refine(
    (s) => /^(0\d{10}|(\+|00)(2340?\d{10}|(?!234)[1-9]\d{7,14}))$/.test(s),
    "Enter the full number. Start with the country code if it is not Nigerian, e.g. +44 7911 123456.",
  );

/** Form text for a whole number. Empty becomes null. */
export const wholeNumber = (max: number) =>
  z
    .string()
    .trim()
    .regex(/^\d*$/, "Use a whole number.")
    .transform((s) => (s ? Number(s) : null))
    .refine((n) => n === null || n <= max, `Use ${max} or less.`);

/** "Payroll, audit" becomes a list with no blanks or repeats. */
export const commaList = (max: number, each: number) =>
  z
    .string()
    .transform((s) => [
      ...new Map(
        s
          .split(",")
          .map((v) => v.trim().replace(/\s+/g, " "))
          .filter(Boolean)
          .map((v) => [v.toLowerCase(), v]),
      ).values(),
    ])
    .refine((list) => list.length <= max, `List up to ${max}.`)
    .refine(
      (list) => list.every((v) => v.length <= each),
      `Keep each one under ${each} characters.`,
    );
