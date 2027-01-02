"use client";
import { Section } from "@/components/site/section";
import { PageError } from "@/components/ui/page-error";
import { useAutoRetry } from "@/hooks/use-auto-retry";

/** Sits inside the public layout, so the header and footer stay on the page. */
export default function PublicError({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  useAutoRetry(error, retry);
  return (
    <Section>
      <PageError onRetry={retry} />
    </Section>
  );
}
