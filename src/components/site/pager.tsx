import Link from "next/link";
import { LinkSpinner } from "@/components/ui/spinner";
import type { PageMeta } from "@/lib/api-response";
import { textLink } from "./section";

/** Previous and next links. Shows nothing when everything fits on one page. */
export function Pager({
  path,
  params,
  meta,
}: {
  path: string;
  params: Record<string, string>;
  meta: PageMeta;
}) {
  if (meta.totalPages <= 1) return null;
  const href = (page: number) =>
    `${path}?${new URLSearchParams(Object.entries({ ...params, page: page > 1 ? String(page) : "" }).filter(([, v]) => v))}`;
  return (
    <nav
      aria-label="Pages"
      className="mt-10 flex items-center justify-between gap-4 border-t border-rule pt-5 text-sm"
    >
      {meta.page > 1 ? (
        <Link href={href(meta.page - 1)} className={textLink}>
          Previous
          <LinkSpinner />
        </Link>
      ) : (
        <span />
      )}
      <span className="text-muted">
        Page {meta.page} of {meta.totalPages}
      </span>
      {meta.page < meta.totalPages ? (
        <Link href={href(meta.page + 1)} className={textLink}>
          Next
          <LinkSpinner />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
