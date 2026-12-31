/** One grey block that stands in for content while it loads. Set its size with `className`. */
export const Skeleton = ({ className = "" }: { className?: string }) => (
  <div
    aria-hidden
    className={`animate-pulse rounded-sm bg-mist motion-reduce:animate-none ${className}`}
  />
);

/** Tells screen readers that something is loading, and waits a moment so quick loads do not flash. */
const Placeholder = ({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) => (
  <div role="status" className={`animate-appear ${className}`}>
    <span className="sr-only">Loading…</span>
    {children}
  </div>
);

const box = "rounded border border-rule bg-white";
const times = (n: number) => Array.from({ length: n }, (_, i) => i);

/** For lists and anything without its own shape below. */
export const ListSkeleton = ({ rows = 4 }: { rows?: number }) => (
  <Placeholder className={`${box} divide-y divide-line px-5`}>
    {times(rows).map((i) => (
      <div key={i} className="flex items-center gap-3.5 py-4">
        <Skeleton className="size-10 shrink-0 !rounded-full" />
        <div className="grid flex-1 gap-2">
          <Skeleton className="h-4 w-2/5" />
          <Skeleton className="h-3.5 w-3/5" />
        </div>
      </div>
    ))}
  </Placeholder>
);

export const TableSkeleton = ({ rows = 8 }: { rows?: number }) => (
  <Placeholder className={`${box} divide-y divide-line`}>
    <div className="px-4.5 py-3.5 max-sm:hidden">
      <Skeleton className="h-3.5 w-1/3" />
    </div>
    {times(rows).map((i) => (
      <div
        key={i}
        className="grid gap-2 p-4 sm:grid-cols-[2fr_1fr_1fr_1fr] sm:items-center sm:gap-6 sm:px-4.5"
      >
        <Skeleton className="h-4 w-3/5" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-4 w-3/5 max-sm:hidden" />
        <Skeleton className="h-4 w-2/5 max-sm:hidden" />
      </div>
    ))}
  </Placeholder>
);

/** For the details in a side panel. */
export const DetailsSkeleton = () => (
  <Placeholder className="grid gap-8 py-5">
    {times(2).map((part) => (
      <div key={part} className="grid gap-3">
        <Skeleton className="h-5 w-24" />
        {times(4).map((i) => (
          <div key={i} className="grid grid-cols-[104px_1fr] gap-4">
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
          </div>
        ))}
      </div>
    ))}
  </Placeholder>
);

/** For the first page of a dashboard. */
export const DashboardSkeleton = () => (
  <Placeholder className="grid gap-7">
    <div className="grid gap-2.5">
      <Skeleton className="h-9 w-72 max-w-full" />
      <Skeleton className="h-4 w-56" />
    </div>
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {times(4).map((i) => (
        <div key={i} className={`${box} grid gap-3 p-4`}>
          <Skeleton className="h-4 w-3/5" />
          <Skeleton className="h-8 w-12" />
          <Skeleton className="h-3.5 w-4/5" />
        </div>
      ))}
    </div>
    <div className="grid gap-4.5 xl:grid-cols-[minmax(0,1fr)_330px]">
      <Skeleton className="h-80" />
      <Skeleton className="h-80 max-xl:hidden" />
    </div>
  </Placeholder>
);
