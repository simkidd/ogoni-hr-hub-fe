/** Reads a CSV file saved by Excel or Google Sheets. Commas, semicolons and tabs all work. Empty lines are left out. */
export function parseCsv(text: string): { line: number; cells: string[] }[] {
  const source = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const firstLine = source.slice(0, (source + "\n").indexOf("\n"));
  const count = (mark: string) => firstLine.split(mark).length;
  const separator = [",", ";", "\t"].reduce((best, mark) =>
    count(mark) > count(best) ? mark : best,
  );
  const rows: { line: number; cells: string[] }[] = [];
  let cells: string[] = [];
  let cell = "";
  let quoted = false;
  const endCell = () => {
    cells.push(cell.trim());
    cell = "";
  };
  const endRow = () => {
    endCell();
    rows.push({ line: rows.length + 1, cells });
    cells = [];
  };
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (source[i + 1] === '"') cell += source[i++];
      else quoted = false;
    } else if (c === '"' && !cell.trim()) {
      quoted = true;
      cell = "";
    } else if (c === separator) endCell();
    else if (c === "\n") endRow();
    else cell += c;
  }
  if (cell || cells.length) endRow();
  return rows.filter((row) => row.cells.some(Boolean));
}

/** Saves rows as a CSV file on this computer. */
export function downloadCsv(name: string, rows: (string | number)[][]) {
  const text = rows
    .map((row) =>
      row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","),
    )
    .join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\uFEFF" + text], { type: "text/csv" }),
  );
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
}
