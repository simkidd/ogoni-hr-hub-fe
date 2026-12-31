import Link from "next/link";
import { textLink } from "@/components/site/section";
import { recently } from "@/lib/format";
import type { JobApplication } from "@/interfaces/job.interface";
import { jobStatuses } from "./job-applications";
import { Tag } from "./parts";

const columns: {
  title: string;
  has: JobApplication["status"][];
  tab: string;
}[] = [
  { title: "Sent", has: ["SUBMITTED"], tab: "waiting" },
  { title: "Shortlisted", has: ["SHORTLISTED"], tab: "shortlisted" },
  { title: "Interview", has: ["INTERVIEW"], tab: "shortlisted" },
  { title: "Decision", has: ["HIRED", "REJECTED"], tab: "finished" },
];
const most = 3;

/** Where every job application is, from sent to decided. */
export function ApplicationBoard({
  applications,
  base,
  onView,
}: {
  applications: JobApplication[];
  base: string;
  onView: (application: JobApplication) => void;
}) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:gap-3.5">
      {columns.map(({ title, has, tab }) => {
        const inside = applications.filter((a) => has.includes(a.status));
        return (
          <li
            key={title}
            className={`rounded bg-sage p-3 xl:min-h-60 ${inside.length ? "" : "max-sm:hidden"}`}
          >
            <h3 className="flex justify-between px-0.5 font-display font-semibold">
              {title}
              <span className="font-sans text-sm font-normal text-muted">
                {inside.length}
              </span>
            </h3>
            <ul className="mt-2.5 grid gap-2.5">
              {inside.slice(0, most).map((a) => (
                <li
                  key={a.id}
                  className={`rounded border bg-white p-3.5 ${a.status === "INTERVIEW" ? "border-gold ring-1 ring-gold" : "border-rule"}`}
                >
                  <h4 className="text-[15px] font-semibold">
                    <button
                      type="button"
                      aria-label={`Open ${a.job.title}`}
                      onClick={() => onView(a)}
                      className="text-left hover:text-forest hover:underline"
                    >
                      {a.job.title}
                    </button>
                  </h4>
                  <p className="text-sm">{a.job.employer.name}</p>
                  <p className="mt-1 text-sm text-muted">
                    Sent {recently(a.submittedAt)}
                  </p>
                  {title === "Decision" && (
                    <p className="mt-2">
                      <Tag tone={jobStatuses[a.status][1]}>
                        {jobStatuses[a.status][0]}
                      </Tag>
                    </p>
                  )}
                </li>
              ))}
            </ul>
            {inside.length > most && (
              <Link
                href={`${base}/applications?tab=${tab}`}
                className={`${textLink} mt-2.5 inline-block px-0.5 text-sm`}
              >
                See {inside.length - most} more
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
