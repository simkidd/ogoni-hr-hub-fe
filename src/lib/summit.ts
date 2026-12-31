import type { SummitCategory, SummitRow } from "@/interfaces/summit.interface";

export const summitCategories: Record<SummitCategory, string> = {
  ARTISAN: "Artisan",
  PROFESSIONAL: "Professional",
  ENTREPRENEUR: "Entrepreneur",
  BUSINESS_OWNER: "Business owner",
  STUDENT: "Student",
  JOB_SEEKER: "Job seeker",
  OTHER: "Other",
};

export type SummitField = Exclude<keyof SummitRow, "rowNumber">;

/** What a file can hold, the longest text the API takes, and how such a column is usually called. */
export const summitFields: Record<
  SummitField,
  { label: string; max: number; names: RegExp }
> = {
  fullName: { label: "Full name", max: 120, names: /name/i },
  phone: { label: "Phone", max: 40, names: /phone|tel|mobile|gsm|whatsapp/i },
  email: { label: "Email", max: 200, names: /mail/i },
  lga: { label: "LGA", max: 40, names: /\bl\.?\s?g\.?\s?a\b|local gov/i },
  community: { label: "Community", max: 80, names: /communit|town|village/i },
  occupation: {
    label: "Work",
    max: 80,
    names: /occupation|job|work|trade|skill|profession/i,
  },
  category: {
    label: "Group",
    max: 80,
    names: /categor|class|group|type/i,
  },
};

/** Which column of the file goes in each field. -1 means none. */
export type ColumnMap = Record<SummitField, number>;

export function guessColumns(header: string[]): ColumnMap {
  const taken = new Set<number>();
  return Object.fromEntries(
    Object.entries(summitFields).map(([field, { names }]) => {
      const at = header.findIndex((h, i) => !taken.has(i) && names.test(h));
      if (at >= 0) taken.add(at);
      return [field, at];
    }),
  ) as ColumnMap;
}

const simple = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");
const toCategory = (cell: string) =>
  (Object.entries(summitCategories) as [SummitCategory, string][]).find(
    ([, label]) => simple(label) === simple(cell).replace(/s$/, ""),
  )?.[0];

/** The rows to send, and the lines left out because the name is missing or a text is too long. */
export function toSummitRows(
  lines: { line: number; cells: string[] }[],
  columns: ColumnMap,
) {
  const rows: SummitRow[] = [];
  const skipped: number[] = [];
  const fields = Object.entries(summitFields) as [
    SummitField,
    (typeof summitFields)[SummitField],
  ][];
  for (const { line, cells } of lines) {
    const values = fields.flatMap(([field, { max }]) => {
      const text = cells[columns[field]] ?? "";
      return text ? [{ field, text, tooLong: text.length > max }] : [];
    });
    if (
      !values.some((v) => v.field === "fullName") ||
      values.some((v) => v.tooLong)
    ) {
      skipped.push(line);
      continue;
    }
    const { category, ...row } = Object.fromEntries(
      values.map((v) => [v.field, v.text]),
    ) as Record<SummitField, string>;
    rows.push({
      rowNumber: line,
      ...row,
      category: category ? toCategory(category) : undefined,
    });
  }
  return { rows, skipped };
}
