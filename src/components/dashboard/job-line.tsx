import { Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate, jobPay, joined } from "@/lib/format";
import type { Job } from "@/interfaces/job.interface";
import { IconBox } from "./parts";

/** An open job in a list on a dashboard. `aside` goes before the button. */
export function JobLine({
  job,
  aside,
  onView,
}: {
  job: Job;
  aside?: React.ReactNode;
  onView: () => void;
}) {
  return (
    <li className="flex items-center gap-3.5 py-4">
      <IconBox icon={Briefcase} />
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold">{job.title}</h3>
        <p className="text-sm text-muted">
          {joined(", ", job.employer.name, job.location)}
        </p>
        <p className="text-sm text-muted">
          <span className="font-medium text-ink">{jobPay(job)}</span>
          {job.closesAt && `, closes ${formatDate(job.closesAt)}`}
        </p>
      </div>
      {aside}
      <Button
        type="button"
        variant="outline"
        aria-label={`View ${job.title}`}
        onClick={onView}
      >
        View
      </Button>
    </li>
  );
}
