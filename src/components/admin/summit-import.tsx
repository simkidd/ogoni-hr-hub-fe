"use client";
import { useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { card, PageHead } from "@/components/dashboard/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { Select } from "@/components/ui/field";
import { RecordTable } from "@/components/ui/record-table";
import { useImportSummit } from "@/hooks/mutations/use-summit-actions";
import { parseCsv } from "@/lib/csv";
import { countOf, formatNumber } from "@/lib/format";
import {
  guessColumns,
  summitCategories,
  summitFields,
  toSummitRows,
  type ColumnMap,
  type SummitField,
} from "@/lib/summit";
import { Facts } from "@/components/dashboard/record-parts";

interface Sheet {
  name: string;
  header: string[];
  lines: ReturnType<typeof parseCsv>;
}

const h2 = "font-display text-xl font-semibold tracking-[-0.02em]";
const PREVIEW = 5;

export function SummitImport() {
  const [sheet, setSheet] = useState<Sheet | null>(null);

  async function choose(file: File) {
    const [header, ...lines] = /\.(csv|txt|tsv)$/i.test(file.name)
      ? parseCsv(await file.text())
      : [];
    if (!lines.length) {
      toast.error(
        header
          ? "This file has no rows under the first line."
          : "Choose a CSV file. In Excel, use Save as and pick CSV.",
      );
      return;
    }
    setSheet({ name: file.name, header: header.cells, lines });
  }

  return (
    <>
      <PageHead
        title="Import a file"
        intro="Add people from a summit sign-up sheet. Nothing is saved until you press Import."
      />
      <section className={`${card} p-5 sm:p-7`}>
        <h2 className={h2}>1. Choose the file</h2>
        <p className="mt-1.5 max-w-2xl text-muted">
          It must be a CSV file with the column names on the first line. In
          Excel or Google Sheets, save or download the sheet as CSV.
        </p>
        <input
          type="file"
          accept=".csv,.tsv,.txt,text/csv"
          aria-label="CSV file"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void choose(file);
          }}
          className="mt-4 block w-full text-[15px] file:mr-4 file:min-h-10 file:cursor-pointer file:rounded file:border file:border-solid file:border-forest file:bg-white file:bg-[position:16px_center] file:pr-4 file:pl-10 file:font-semibold file:text-forest"
        />
      </section>
      {sheet && <Columns key={sheet.name + sheet.lines.length} sheet={sheet} />}
    </>
  );
}

function Columns({ sheet }: { sheet: Sheet }) {
  const [columns, setColumns] = useState<ColumnMap>(() =>
    guessColumns(sheet.header),
  );
  const [sent, setSent] = useState(0);
  const save = useImportSummit();
  const { rows, skipped } = toSummitRows(sheet.lines, columns);

  if (save.isSuccess) {
    const r = save.data;
    return (
      <section className={`${card} grid gap-4 p-5 sm:p-7`}>
        <h2 className={h2}>{sheet.name} is imported</h2>
        <Facts
          rows={[
            ["Added", formatNumber(r.imported)],
            ["Already on the list", formatNumber(r.alreadyImported)],
            ["Possible duplicates", formatNumber(r.possibleDuplicates)],
            ["Incomplete", formatNumber(r.incomplete)],
            ["Left out", skipped.length > 0 && formatNumber(skipped.length)],
          ]}
        />
        <div className="flex flex-wrap gap-2.5">
          {r.possibleDuplicates > 0 && (
            <ButtonLink href="/admin/summit?status=POSSIBLE_DUPLICATE">
              Check duplicates
            </ButtonLink>
          )}
          <ButtonLink href="/admin/summit" variant="outline">
            Open the list
          </ButtonLink>
        </div>
      </section>
    );
  }
  return (
    <>
      <section className={`${card} p-5 sm:p-7`}>
        <h2 className={h2}>2. Match the columns</h2>
        <p className="mt-1.5 text-muted">
          Pick the column in your file for each detail. Full name is needed.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(summitFields).map(([field, { label }]) => (
            <Select
              key={field}
              label={label}
              value={columns[field as SummitField]}
              disabled={save.isPending}
              onChange={(e) =>
                setColumns({ ...columns, [field]: Number(e.target.value) })
              }
            >
              <option value={-1}>Not in the file</option>
              {sheet.header.map((name, i) => (
                <option key={i} value={i}>
                  {name || `Column ${i + 1}`}
                </option>
              ))}
            </Select>
          ))}
        </div>
      </section>
      <section className="grid gap-4">
        <div>
          <h2 className={h2}>3. Check and import</h2>
          <p className="mt-1.5 text-muted">
            {countOf(rows.length, "person", "people")} will be added.
            {rows.length > PREVIEW && ` The first ${PREVIEW} are below.`}
            {skipped.length > 0 &&
              ` ${countOf(skipped.length, "line is", "lines are")} left out, because the name is missing or a text is too long: ${skipped.slice(0, 10).join(", ")}${skipped.length > 10 ? " and more" : ""}.`}
          </p>
        </div>
        {rows.length > 0 && (
          <RecordTable
            columns={[
              "Name",
              "Phone",
              "Email",
              "LGA",
              "Community",
              "Work",
              "Group",
            ]}
            rows={rows.slice(0, PREVIEW).map((r) => ({
              id: String(r.rowNumber),
              cells: [
                r.fullName,
                r.phone,
                r.email,
                r.lga,
                r.community,
                r.occupation,
                summitCategories[r.category ?? "OTHER"],
              ],
            }))}
          />
        )}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button
            type="button"
            icon={Upload}
            pending={save.isPending}
            disabled={!rows.length}
            onClick={() => {
              setSent(0);
              save.mutate(
                { sourceFile: sheet.name, rows, onProgress: setSent },
                { onSuccess: () => toast.success("The file is imported.") },
              );
            }}
          >
            Import {countOf(rows.length, "person", "people")}
          </Button>
          {save.isPending && (
            <p role="status" className="text-muted">
              {formatNumber(sent)} of {formatNumber(rows.length)} sent. Keep
              this page open.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
