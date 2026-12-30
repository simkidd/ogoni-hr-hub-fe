"use client";
import { LoaderCircle } from "lucide-react";
import { useLinkStatus } from "next/link";

/** Decoration only. Put words beside it, such as "Saving…". */
export const Spinner = ({ className = "size-4" }: { className?: string }) => (
  <LoaderCircle
    aria-hidden
    className={`shrink-0 animate-spin motion-reduce:animate-none ${className}`}
  />
);

/** Goes inside a `Link`. Spins just after the text, without moving anything, until the next page is ready. */
export function LinkSpinner() {
  const { pending } = useLinkStatus();
  return (
    pending && (
      <span className="relative">
        <Spinner className="absolute top-1/2 left-0.5 -mt-1.5 size-3" />
      </span>
    )
  );
}
