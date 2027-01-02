import type { Metadata } from "next";
import { DraftApplication } from "@/components/funding-form/application-form";

export const metadata: Metadata = { title: "Funding application" };

export default async function ApplicationPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ step?: string | string[] }>;
}) {
  const [{ id }, { step }] = await Promise.all([params, searchParams]);
  return (
    <DraftApplication
      id={id}
      step={typeof step === "string" ? step : undefined}
    />
  );
}
