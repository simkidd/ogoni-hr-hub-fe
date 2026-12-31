import { Button } from "@/components/ui/button";
import type { PageMeta } from "@/lib/api-response";

/** Previous and next for lists inside a dashboard. Shows nothing when everything fits on one page. */
export function PageButtons({
  meta,
  onPage,
}: {
  meta: PageMeta;
  onPage: (page: number) => void;
}) {
  if (meta.totalPages <= 1) return null;
  return (
    <nav aria-label="Pages" className="flex items-center justify-between">
      <Button
        type="button"
        variant="outline"
        disabled={meta.page <= 1}
        onClick={() => onPage(meta.page - 1)}
      >
        Previous
      </Button>
      <span className="text-sm text-muted">
        Page {meta.page} of {meta.totalPages}
      </span>
      <Button
        type="button"
        variant="outline"
        disabled={meta.page >= meta.totalPages}
        onClick={() => onPage(meta.page + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
