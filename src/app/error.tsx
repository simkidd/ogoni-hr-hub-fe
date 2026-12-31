"use client";
import { Logo } from "@/components/layout/logo";
import { PageError } from "@/components/ui/page-error";

/** Dashboards, sign-in and onboarding pages. Public pages have their own, which keeps the header and footer. */
export default function AppError({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto grid min-h-dvh max-w-xl content-center gap-10 px-5 py-12">
      <Logo />
      <PageError onRetry={retry} />
    </main>
  );
}
