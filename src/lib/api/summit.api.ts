import { api } from "@/lib/api-client";
import type {
  ImportResult,
  SummitCategory,
  SummitFilter,
  SummitRecord,
  SummitRow,
  SummitSummary,
} from "@/interfaces/summit.interface";

const ROWS_PER_REQUEST = 200;

export const summitApi = {
  records: (filter: SummitFilter) =>
    api.page<SummitRecord>("/summit/records", filter),
  summary: () => api.get<SummitSummary>("/summit/summary"),
  classify: ({ id, category }: { id: string; category: SummitCategory }) =>
    api.patch<SummitRecord>(`/summit/records/${id}`, { category }),
  resolve: ({ id, action }: { id: string; action: "MERGE" | "KEEP_BOTH" }) =>
    api.post<SummitRecord>(`/summit/records/${id}/resolve`, { action }),
  /** Sends a long list in parts. If a part fails, sending the same file again adds only what is missing. */
  import: async ({
    sourceFile,
    rows,
    onProgress,
  }: {
    sourceFile: string;
    rows: SummitRow[];
    onProgress: (sent: number) => void;
  }) => {
    const total: ImportResult = {
      imported: 0,
      alreadyImported: 0,
      possibleDuplicates: 0,
      incomplete: 0,
    };
    for (let at = 0; at < rows.length; at += ROWS_PER_REQUEST) {
      const part = rows.slice(at, at + ROWS_PER_REQUEST);
      const result = await api.post<ImportResult>("/summit/import", {
        sourceFile,
        rows: part,
      });
      for (const key of Object.keys(total) as (keyof ImportResult)[])
        total[key] += result[key];
      onProgress(at + part.length);
    }
    return total;
  },
};
