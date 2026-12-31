import type { Metadata } from "next";
import { JoinForm } from "@/components/auth/join-form";
import { readParam, type SearchParams } from "@/lib/search-params";

export const metadata: Metadata = {
  title: "Create your staff account",
  // The link is a secret, so other sites must not see it.
  referrer: "no-referrer",
};

export default async function JoinPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return <JoinForm token={readParam(await searchParams, "token")} />;
}
