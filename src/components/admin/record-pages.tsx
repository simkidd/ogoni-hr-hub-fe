"use client";
import type { UseQueryResult } from "@tanstack/react-query";
import { PageButtons } from "@/components/dashboard/page-buttons";
import { Nothing } from "@/components/dashboard/parts";
import { Button } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { RecordTable, type TableRow } from "@/components/ui/record-table";
import { TableSkeleton } from "@/components/ui/skeleton";
import type { PageMeta } from "@/lib/api-response";

/** One page of records from the API, with buttons for the other pages. */
export function RecordPages<Item extends { id: string }>({
  query,
  columns,
  row,
  empty,
  onPage,
}: {
  query: Pick<
    UseQueryResult<{ items: Item[]; meta: PageMeta }>,
    "data" | "error" | "refetch"
  >;
  columns: string[];
  row: (item: Item) => Omit<TableRow, "id">;
  /** Shown when there is nothing. */
  empty: string;
  onPage: (page: number) => void;
}) {
  return (
    <QueryState queries={[query]} skeleton={<TableSkeleton />}>
      {() => {
        const { items, meta } = query.data!;
        return items.length ? (
          <>
            <RecordTable
              columns={columns}
              rows={items.map((item) => ({ id: item.id, ...row(item) }))}
            />
            <PageButtons meta={meta} onPage={onPage} />
          </>
        ) : meta.page > 1 ? (
          // An old address, or the last records of this page are gone.
          <div className="grid justify-items-start gap-3">
            <Nothing>There is nothing on page {meta.page}.</Nothing>
            <Button type="button" variant="outline" onClick={() => onPage(1)}>
              Go to page 1
            </Button>
          </div>
        ) : (
          <Nothing>{empty}</Nothing>
        );
      }}
    </QueryState>
  );
}
