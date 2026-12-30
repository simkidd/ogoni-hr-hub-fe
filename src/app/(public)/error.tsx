"use client";
import { Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";

export default function PublicError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <Section>
      <h1 className="font-display text-4xl font-bold tracking-[-0.03em]">
        This page could not load
      </h1>
      <p className="mt-3 mb-6 text-muted">
        We could not reach the server. Please try again in a moment.
      </p>
      <Button variant="forest" onClick={() => retry()}>
        Try again
      </Button>
    </Section>
  );
}
