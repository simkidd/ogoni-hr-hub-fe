import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplyButton } from "@/components/site/apply-button";
import { FactList } from "@/components/site/record-list";
import { SaveButton } from "@/components/site/save-button";
import { detailGrid, PageBanner, Section, TextBlock } from "@/components/site/section";
import { jobDeadline, jobPay, jobTypes } from "@/lib/format";
import { publicApi } from "@/lib/public-api";
import type { Job } from "@/interfaces/job.interface";

type Props = { params: Promise<{ id: string }> };
const find = async (params: Props["params"]) => publicApi.find<Job>("/jobs", (await params).id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params))?.title };
}

export default async function JobPage({ params }: Props) {
  const job = await find(params);
  if (!job) notFound();
  const open = job.status === "OPEN";
  return (
    <>
      <PageBanner title={job.title} intro={`${job.employer.name}, ${job.location}`} />
      <Section className={detailGrid}>
        <div className="grid gap-9">
          <TextBlock title="The role">{job.description}</TextBlock>
          {job.requirements && <TextBlock title="Requirements">{job.requirements}</TextBlock>}
          <TextBlock title="How to apply">Apply with your profile before the deadline. The employer will see your name, phone number and email. Never pay a fee to apply.</TextBlock>
        </div>
        <aside className="grid gap-4">
          <FactList facts={[["Type", jobTypes[job.type]], ["Pay", jobPay(job)], ["Deadline", jobDeadline(job)], ["Openings", String(job.openings)], ["Status", open ? "Open" : "Closed"]]} />
          {open && <ApplyButton jobId={job.id} />}
          <SaveButton target={{ jobId: job.id }}>Save job</SaveButton>
        </aside>
      </Section>
    </>
  );
}
