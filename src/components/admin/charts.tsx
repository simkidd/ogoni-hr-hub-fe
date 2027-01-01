import { formatNumber } from "@/lib/format";
import { CutText, Tooltip } from "@/components/ui/tooltip";

/** Counts by name, as bars. Every bar has its number, so there is no axis. */
export function CountBars({
  rows,
}: {
  rows: { label: string; count: number }[];
}) {
  const most = Math.max(1, ...rows.map((r) => r.count));
  return (
    <dl className="grid gap-3 text-sm">
      {rows.map(({ label, count }) => (
        <div
          key={label}
          className="grid grid-cols-[104px_1fr_auto] items-center gap-2.5"
        >
          <CutText as="dt">{label}</CutText>
          <dd className="col-start-3 min-w-6 text-right font-semibold">
            {count}
          </dd>
          <div aria-hidden className="col-start-2 row-start-1 h-2.5">
            <div
              className="h-full rounded-r bg-forest"
              style={{ width: `${(count / most) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </dl>
  );
}

const fullMonth = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const monthName = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  timeZone: "UTC",
});

/** People who joined in each month. `month` is "2026-12". */
export function MonthColumns({
  rows,
}: {
  rows: { month: string; count: number }[];
}) {
  const most = Math.max(1, ...rows.map((r) => r.count));
  return (
    <ol className="mt-4 grid auto-cols-fr grid-flow-col text-center text-[13px]">
      {rows.map(({ month, count }) => {
        const date = new Date(`${month}-01T00:00:00Z`);
        return (
          <Tooltip
            key={month}
            side="bottom"
            text={`${fullMonth.format(date)}: ${formatNumber(count)} joined`}
          >
            <li>
              <div className="flex h-42 flex-col items-center justify-end gap-1 border-b border-rule font-semibold">
                {count}
                <div
                  aria-hidden
                  className="w-8.5 max-w-[70%] rounded-t bg-forest"
                  style={{ height: `${(count / most) * 136}px` }}
                />
              </div>
              <span className="mt-1.5 block text-muted">
                {monthName.format(date)}
              </span>
            </li>
          </Tooltip>
        );
      })}
    </ol>
  );
}
