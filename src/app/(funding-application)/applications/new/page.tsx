import type { Metadata } from "next";
import { NewApplication } from "@/components/funding-form/application-form";

export const metadata: Metadata = { title: "Apply for funding" };

export default async function NewApplicationPage({
  searchParams,
}: {
  searchParams: Promise<{ programme?: string | string[] }>;
}) {
  const { programme } = await searchParams;
  return (
    <NewApplication
      programmeId={typeof programme === "string" ? programme : undefined}
    />
  );
}
