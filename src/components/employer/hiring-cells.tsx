import type { MyJob } from "@/interfaces/job.interface";
import { jobDeadline } from "@/lib/format";

export const hiringColumns = [
  "To review",
  "Shortlisted",
  "Interview",
  "Hired",
  "Closes",
];

/** How far the hiring for one job is, to go under `hiringColumns`. */
export const hiringCells = (job: MyJob) => {
  const { applicationsByStatus: n, openings } = job;
  const closes = jobDeadline(job);
  return [
    <Count
      key="review"
      phone={`${n.SUBMITTED} to review`}
      strong={n.SUBMITTED > 0}
    >
      {n.SUBMITTED}
    </Count>,
    <Count key="shortlisted" phone={`${n.SHORTLISTED} shortlisted`}>
      {n.SHORTLISTED}
    </Count>,
    <Count key="interview" phone={`${n.INTERVIEW} to interview`}>
      {n.INTERVIEW}
    </Count>,
    <Count key="hired" phone={`${n.HIRED} of ${openings} hired`}>
      {n.HIRED} of {openings}
    </Count>,
    <Count key="closes" phone={job.closesAt ? `Closes ${closes}` : closes}>
      {closes}
    </Count>,
  ];
};

/** Phones have no column names, so the number says what it counts. */
const Count = ({
  phone,
  strong = false,
  children,
}: {
  phone: string;
  strong?: boolean;
  children: React.ReactNode;
}) => (
  <span className={strong ? "font-semibold text-forest" : ""}>
    <span className={`max-sm:hidden ${strong ? "font-display text-lg" : ""}`}>
      {children}
    </span>
    <span className="sm:hidden">{phone}</span>
  </span>
);
