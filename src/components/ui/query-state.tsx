"use client";
import type { UseQueryResult } from "@tanstack/react-query";
import { ListSkeleton } from "./skeleton";
import { ErrorState } from "./states";

/** Shows a skeleton or an error, then the content once every query has its data. */
export function QueryState({
  queries,
  skeleton = <ListSkeleton />,
  children,
}: {
  queries: Pick<UseQueryResult, "data" | "error" | "refetch">[];
  skeleton?: React.ReactNode;
  children: () => React.ReactNode;
}) {
  const failed = queries.find((q) => q.error && q.data === undefined);
  if (failed)
    return (
      <ErrorState
        message={failed.error!.message}
        onRetry={() => queries.forEach((q) => q.error && void q.refetch())}
      />
    );
  if (queries.some((q) => q.data === undefined)) return skeleton;
  return children();
}
