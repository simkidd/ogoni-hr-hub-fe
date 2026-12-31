"use client";
import { Section } from "@/components/site/section";
import { PageError } from "@/components/ui/page-error";

/** Sits inside the public layout, so the header and footer stay on the page. */
export default function PublicError({ retry }: { retry: () => void }) {
  return (
    <Section>
      <PageError onRetry={retry} />
    </Section>
  );
}
