export interface TableRow {
  id: string;
  /** The first cell is the name of the record. */
  cells: [React.ReactNode, ...React.ReactNode[]];
  /** What can be done with this row: a button or a `RowMenu`. */
  actions?: React.ReactNode;
}

/** Records in a table. On phones each row becomes a short block. */
export function RecordTable({
  columns,
  rows,
  footer,
}: {
  columns: string[];
  rows: TableRow[];
  /** Goes under the rows, inside the border. */
  footer?: React.ReactNode;
}) {
  const hasActions = rows.some((row) => row.actions);
  return (
    <div className="rounded border border-rule bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[15px] max-sm:block">
          <thead className="max-sm:sr-only">
            <tr className="border-b border-rule">
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="px-4.5 py-3 text-[13px] font-semibold text-muted"
                >
                  {column}
                </th>
              ))}
              {hasActions && (
                <th scope="col">
                  <span className="sr-only">Actions</span>
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-line max-sm:block">
            {rows.map(({ id, cells: [name, ...cells], actions }) => (
              <tr
                key={id}
                className={`relative max-sm:flex max-sm:flex-wrap max-sm:items-center max-sm:gap-x-3 max-sm:gap-y-1 max-sm:p-4 ${actions ? "max-sm:pr-24" : ""}`}
              >
                <td className="font-semibold max-sm:basis-full sm:px-4.5 sm:py-3.5">
                  {name}
                </td>
                {cells.map((cell, i) => (
                  <td
                    key={columns[i + 1]}
                    className="max-sm:text-sm max-sm:text-muted max-sm:empty:hidden sm:px-4.5 sm:py-3.5"
                  >
                    {cell}
                  </td>
                ))}
                {hasActions && (
                  <td className="max-sm:absolute max-sm:top-3 max-sm:right-3 sm:w-0 sm:py-1.5 sm:pr-3">
                    <div className="flex justify-end">{actions}</div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footer && <div className="border-t border-line">{footer}</div>}
    </div>
  );
}
