"use client";
import { useMyApplications } from "@/hooks/queries/use-funding";
import { FundingTable } from "./funding-applications";
import { JobApplications } from "./job-applications";
import { Panel } from "./parts";

/** Jobs first, then funding once there is any. */
export function ArtisanApplications() {
  const base = "/dashboard/artisan";
  const funding = useMyApplications().data ?? [];
  return (
    <>
      <JobApplications base={base} />
      {funding.length > 0 && (
        <Panel
          title="Funding requests"
          href={`${base}/funding`}
          linkLabel="Find funding"
        >
          <FundingTable applications={funding} />
        </Panel>
      )}
    </>
  );
}
