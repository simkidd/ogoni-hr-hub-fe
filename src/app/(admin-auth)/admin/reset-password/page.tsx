import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { readParam, type SearchParams } from "@/lib/search-params";

export const metadata: Metadata = {
  title: "Set a new password",
  // The link is a secret, so other sites must not see it.
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

export default async function StaffResetPasswordPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const token = readParam(await searchParams, "token");
  return <ResetPasswordForm staff token={token} />;
}
