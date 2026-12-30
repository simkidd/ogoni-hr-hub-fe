export function DataTable({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto border border-line bg-white">
      <table className="w-full text-left text-sm">
        <thead><tr>{columns.map((c) => <th key={c} className="border-b border-line p-3">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="border-b border-line p-3">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
