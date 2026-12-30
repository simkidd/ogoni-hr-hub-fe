"use client";
import type { UseQueryResult } from "@tanstack/react-query";
import { ErrorState, Loading } from "./states";

/** Shows loading and error states, then the content once every query has its data. */
export function QueryState({
  queries,
  children,
}: {
  queries: Pick<UseQueryResult, "data" | "error" | "refetch">[];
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
  if (queries.some((q) => q.data === undefined)) return <Loading />;
  return children();
}
