"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Select, TextArea } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { QueryState } from "@/components/ui/query-state";
import { useReviewVerification } from "@/hooks/mutations/use-review-verification";
import { useVerifications } from "@/hooks/queries/use-verifications";
import { formatDate, joined, placeOf } from "@/lib/format";
import type {
  ReviewOutcome,
  VerificationItem,
} from "@/interfaces/verification.interface";
import { outcomes } from "@/lib/api/verification.api";

const kinds = { person: "Person", business: "Business", employer: "Employer" };

export function VerificationQueue() {
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<VerificationItem | null>(null);
  const queue = useVerifications(page);
  const meta = queue.data?.meta;
  return (
    <>
      <div>
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em]">
          To verify
        </h1>
        <p className="mt-2 text-muted">
          {meta
            ? `${meta.total} ${meta.total === 1 ? "record" : "records"} waiting, oldest first.`
            : "People, businesses and employers waiting for a check."}
        </p>
      </div>
      <QueryState queries={[queue]}>
        {() =>
          queue.data!.items.length ? (
            <ul className="divide-y divide-rule border border-rule bg-white">
              {queue.data!.items.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <h2 className="font-display text-lg font-semibold">
                      {item.name}
                    </h2>
                    <p className="text-sm text-muted">
                      {joined(
                        " · ",
                        item.type === "person"
                          ? (item.kind ?? kinds.person)
                          : joined(": ", kinds[item.type], item.kind),
                        placeOf(item),
                        `Waiting since ${formatDate(item.since)}`,
                      )}
                    </p>
                  </div>
                  {item.canReview ? (
                    <Button
                      type="button"
                      variant="outline"
                      aria-label={`Review ${item.name}`}
                      onClick={() => setSelected(item)}
                    >
                      Review
                    </Button>
                  ) : (
                    <p className="text-sm text-muted">
                      Another officer must check this one.
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="border border-rule bg-white p-6">
              Nothing is waiting. New records appear here.
            </p>
          )
        }
      </QueryState>
      {meta && meta.totalPages > 1 && (
        <nav aria-label="Pages" className="flex items-center justify-between">
          <Button
            type="button"
            variant="outline"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-muted">
            Page {meta.page} of {meta.totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            disabled={page >= meta.totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </nav>
      )}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `Review ${selected.name}` : "Review"}
      >
        {selected && (
          <ReviewForm
            key={selected.id}
            item={selected}
            onDone={() => {
              setSelected(null);
              setPage(1);
            }}
          />
        )}
      </Modal>
    </>
  );
}

function ReviewForm({
  item,
  onDone,
}: {
  item: VerificationItem;
  onDone: () => void;
}) {
  const [status, setStatus] = useState<ReviewOutcome>("VERIFIED");
  const review = useReviewVerification();
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        review.mutate(
          {
            id: item.id,
            status,
            note: String(new FormData(e.currentTarget).get("note") ?? ""),
          },
          {
            onSuccess: () => {
              toast.success(`Decision saved for ${item.name}.`);
              onDone();
            },
          },
        );
      }}
    >
      <Select
        label="Decision"
        value={status}
        onChange={(e) => setStatus(e.target.value as ReviewOutcome)}
      >
        {Object.entries(outcomes).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      {status !== "VERIFIED" && (
        <TextArea
          label="What needs to change? They will see this."
          name="note"
          required
          maxLength={1000}
        />
      )}
      {review.error && (
        <p role="alert" className="text-sm text-red-700">
          {review.error.message}
        </p>
      )}
      <Button variant="forest" pending={review.isPending}>
        {review.isPending ? "Saving…" : "Save decision"}
      </Button>
    </form>
  );
}
