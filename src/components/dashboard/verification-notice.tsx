import { Clock, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { textLink } from "@/components/site/section";
import type { MyBusiness } from "@/interfaces/business.interface";
import type { Company } from "@/interfaces/company.interface";
import type { MyProfile } from "@/interfaces/profile.interface";
import type { Verification } from "@/interfaces/verification.interface";

type Messages = Record<
  Exclude<Verification, "VERIFIED">,
  [title: string, text: string]
>;

const forBusiness: Messages = {
  PENDING: [
    "An officer is checking your business",
    "You can start a funding application while you wait, and send it after the check.",
  ],
  CHANGES_REQUESTED: [
    "An officer asked you to change something",
    "Saving your business sends it back to be checked.",
  ],
  REJECTED: [
    "Your business was not approved",
    "It is not shown in the public directory. Your community centre can help you.",
  ],
};
const forPerson: Messages = {
  PENDING: [
    "An officer is checking your profile",
    "You can use your dashboard and apply for jobs while you wait.",
  ],
  CHANGES_REQUESTED: [
    "An officer asked you to change something",
    "Saving your changes sends your profile back to be checked.",
  ],
  REJECTED: [
    "Your profile was not approved",
    "It is not shown in the public directory. Your community centre can help you.",
  ],
};

const forCompany: Messages = {
  PENDING: [
    "An officer is checking your company",
    "You can post jobs and answer applicants while you wait.",
  ],
  CHANGES_REQUESTED: [
    "An officer asked you to change something",
    "Saving your company sends it back to be checked.",
  ],
  REJECTED: [
    "Your company was not approved",
    "Your jobs are hidden from everyone. Your community centre can help you.",
  ],
};
const forDiaspora: Messages = {
  PENDING: [
    "An officer is checking your profile",
    "People can ask for your advice after it is approved.",
  ],
  CHANGES_REQUESTED: [
    "An officer asked you to change something",
    "Saving your profile sends it back to be checked.",
  ],
  REJECTED: [
    "Your profile was not approved",
    "People cannot find you as a mentor. Your community centre can tell you why.",
  ],
};

function Notice({
  status,
  messages,
  note,
  edit,
}: {
  status: Verification;
  messages: Messages;
  note?: string | null;
  edit?: { href: string; label: string };
}) {
  if (status === "VERIFIED") return null;
  const [title, text] = messages[status];
  const waiting = status === "PENDING";
  const Icon = waiting ? Clock : TriangleAlert;
  return (
    <div className="flex gap-3.5 rounded border border-gold bg-[#fdf6e6] p-4 sm:px-5">
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
      <div>
        <p className="font-semibold">{title}</p>
        {!waiting && note && (
          <p className="mt-0.5 text-[15px]">The officer wrote: “{note}”</p>
        )}
        <p className="mt-0.5 text-[15px]">{text}</p>
        {!waiting && (
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
            {edit && (
              <Link href={edit.href} className={textLink}>
                {edit.label}
              </Link>
            )}
            <Link href="/centres" className={textLink}>
              Find a centre
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

/** Shows nothing for a verified business. */
export const BusinessNotice = ({
  business: { verification, lastReview },
  editHref,
}: {
  business: MyBusiness;
  editHref?: string;
}) => (
  <Notice
    status={verification}
    messages={forBusiness}
    note={lastReview?.note}
    edit={editHref ? { href: editHref, label: "Edit business" } : undefined}
  />
);

/** Shows nothing for a verified company. */
export const CompanyNotice = ({
  company: { verification, lastReview },
  editHref,
}: {
  company: Company;
  editHref?: string;
}) => (
  <Notice
    status={verification}
    messages={forCompany}
    note={lastReview?.note}
    edit={editHref ? { href: editHref, label: "Edit company" } : undefined}
  />
);

/** Shows nothing for a verified person, or before there is anything to check. */
export const PersonNotice = ({
  profile: { verification, work, lastReview },
  editHref,
  editLabel = "Edit work card",
}: {
  profile: MyProfile;
  editHref?: string;
  editLabel?: string;
}) =>
  work && (
    <Notice
      status={verification}
      messages={forPerson}
      note={lastReview?.note}
      edit={editHref ? { href: editHref, label: editLabel } : undefined}
    />
  );

/** Shows nothing for a verified person, or before there is anything to check. */
export const DiasporaNotice = ({
  profile: { verification, diaspora, lastReview },
  editHref,
}: {
  profile: MyProfile;
  editHref?: string;
}) =>
  diaspora && (
    <Notice
      status={verification}
      messages={forDiaspora}
      note={lastReview?.note}
      edit={editHref ? { href: editHref, label: "Edit profile" } : undefined}
    />
  );
