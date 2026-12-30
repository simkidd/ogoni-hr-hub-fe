import type { Metadata } from "next";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "No access",
  robots: { index: false, follow: false },
};

/** Shown by proxy.ts in place of a page the account may not open. */
export default function NoAccessPage() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-lg content-center justify-items-start gap-5 px-5 py-12">
      <Logo />
      <h1 className="font-display text-4xl font-bold tracking-[-0.03em]">
        You don’t have access to this page
      </h1>
      <p className="text-lg text-muted">
        Your account can’t open it. If you think it should, ask an
        administrator.
      </p>
      {/* proxy.ts sends signed-in people from here to their own home page. */}
      <ButtonLink href="/login" prefetch={false}>
        Go to my home page
      </ButtonLink>
      <SignOutButton />
    </main>
  );
}
