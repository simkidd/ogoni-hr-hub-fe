"use client";
import { toast } from "sonner";
import { Initials, Tag } from "@/components/dashboard/parts";
import { textLink } from "@/components/site/section";
import { Drawer } from "@/components/ui/drawer";
import { QueryState } from "@/components/ui/query-state";
import { DetailsSkeleton } from "@/components/ui/skeleton";
import { useReviewVerification } from "@/hooks/mutations/use-review-verification";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import {
  useBusinessRecord,
  useEmployerRecord,
  usePersonRecord,
  useRecord,
} from "@/hooks/queries/use-records";
import {
  availabilities,
  formatDate,
  formatWait,
  joined,
  placeOf,
  years,
} from "@/lib/format";
import { memberLabels } from "@/lib/roles";
import type { Place } from "@/interfaces/location.interface";
import type { Contact } from "@/interfaces/record.interface";
import type {
  ReviewInput,
  VerificationItem,
} from "@/interfaces/verification.interface";
import { Decision } from "./decision";
import {
  Documents,
  EarlierChecks,
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { StateTag, SuspendedTag, verifications } from "./tags";

export const kinds = {
  person: "Person",
  business: "Business",
  employer: "Employer",
} satisfies Record<VerificationItem["type"], string>;

/** Which record to open, and what is already known about it. */
export interface RecordRef {
  type: VerificationItem["type"];
  id: string;
  name: string;
  text: string;
}
export const personRef = (
  p: { id: string; fullName: string; occupation: string | null } & Place,
): RecordRef => ({
  type: "person",
  id: p.id,
  name: p.fullName,
  text: joined(", ", p.occupation, placeOf(p)),
});
export const waitingRef = (item: VerificationItem): RecordRef => ({
  type: item.type,
  id: item.subjectId,
  name: item.name,
  text: joined(", ", item.kind ?? kinds[item.type], placeOf(item)),
});

/** Everything staff see of one record. Officers also get the decision when it is waiting for a check. */
export function RecordPanel({
  record,
  onClose,
}: {
  record: RecordRef | null;
  onClose: () => void;
}) {
  return (
    <Drawer open={!!record} onClose={onClose} label={record?.name ?? "Details"}>
      {record && <Details key={record.id} record={record} onClose={onClose} />}
    </Drawer>
  );
}

const details = {
  person: PersonDetails,
  business: BusinessDetails,
  employer: EmployerDetails,
};

function Details({
  record,
  onClose,
}: {
  record: RecordRef;
  onClose: () => void;
}) {
  const { data } = useRecord(record.type, record.id);
  const { data: user } = useCurrentUser();
  // Kept here because the decision goes away as soon as the record reloads.
  const review = useReviewVerification();
  const Facts = details[record.type];
  const waiting = data?.verifications.find((c) => c.status === "PENDING");
  const checks =
    user?.roles.includes("ADMIN") ||
    user?.roles.includes("VERIFICATION_OFFICER");
  // The API refuses these too.
  const own =
    !!user &&
    !!data &&
    [
      record.id,
      "contact" in data && data.contact?.id,
      "registeredBy" in data && data.registeredBy?.id,
    ].includes(user.id);
  return (
    <>
      <PanelHead
        icon={<Initials name={record.name} />}
        title={record.name}
        text={record.text}
        onClose={onClose}
      />
      <PanelBody>
        {data && (
          <Part>
            {waiting ? (
              <>
                <Tag tone="now">
                  Waiting since {formatDate(waiting.createdAt)}
                </Tag>
                <span className="ml-2.5 text-muted">
                  {formatWait(waiting.createdAt)}
                </span>
              </>
            ) : (
              <StateTag look={verifications[data.verification]} />
            )}
            {"status" in data && data.status === "SUSPENDED" && (
              <span className="ml-2.5">
                <SuspendedTag />
              </span>
            )}
          </Part>
        )}
        <Facts id={record.id} />
      </PanelBody>
      {waiting &&
        checks &&
        (own ? (
          <p className="border-t border-rule bg-sage px-5 py-4 sm:px-6">
            You registered this record or it is your own, so another officer
            must check it.
          </p>
        ) : (
          <CheckDecision
            type={record.type}
            pending={review.isPending ? review.variables.status : undefined}
            onDecide={(status, note) =>
              review.mutate(
                { id: waiting.id, status, note },
                {
                  onSuccess: () => {
                    toast.success(`Decision saved for ${record.name}.`);
                    onClose();
                  },
                },
              )
            }
          />
        ))}
    </>
  );
}

function CheckDecision({
  type,
  pending,
  onDecide,
}: {
  type: RecordRef["type"];
  pending?: ReviewInput["status"];
  onDecide: (status: ReviewInput["status"], note: string) => void;
}) {
  // Only people are shown the note in their own dashboard.
  const seen = type === "person" ? " They will see this." : "";
  return (
    <Decision
      choices={[
        { status: "VERIFIED", label: "Approve" },
        {
          status: "CHANGES_REQUESTED",
          label: "Ask for changes",
          note: { label: `What needs to change?${seen}`, required: true },
        },
        {
          status: "REJECTED",
          label: "Reject",
          note: { label: `Why is it rejected?${seen}`, required: true },
        },
      ]}
      pending={pending}
      onDecide={onDecide}
    />
  );
}

const contactRows = ({
  phone,
  email,
}: Contact): [string, React.ReactNode][] => [
  [
    "Phone",
    <a key="phone" href={`tel:${phone}`} className={textLink}>
      {phone}
    </a>,
  ],
  [
    "Email",
    <a key="email" href={`mailto:${email}`} className={textLink}>
      {email}
    </a>,
  ],
];

const registeredBy = (record: {
  registeredBy: { fullName: string } | null;
  registeredCentre: { name: string } | null;
}) =>
  joined(", ", record.registeredBy?.fullName, record.registeredCentre?.name) ||
  "Signed up online";

function PersonDetails({ id }: { id: string }) {
  const record = usePersonRecord(id);
  return (
    <QueryState queries={[record]} skeleton={<DetailsSkeleton />}>
      {() => {
        const p = record.data!;
        return (
          <>
            <Part title="Contact">
              <Facts
                rows={[
                  ...contactRows(p),
                  ["Lives in", p.currentLocation],
                  ["Gender", p.gender],
                  ["Joined as", p.role && memberLabels[p.role]],
                  ["Registered by", registeredBy(p)],
                ]}
              />
            </Part>
            {p.work && (
              <Part title="Work">
                <Facts
                  rows={[
                    ["Occupation", p.work.occupation],
                    [
                      "Experience",
                      p.work.yearsExperience !== null &&
                        years(p.work.yearsExperience),
                    ],
                    ["Certificate", p.work.certification],
                    ["Education", p.work.education],
                    ["Skills", p.skills.join(", ")],
                    ["Availability", availabilities[p.work.availability]],
                    ["Work history", p.work.workHistory],
                    ["About", p.work.bio],
                  ]}
                />
              </Part>
            )}
            <Part title="Documents">
              <Documents documents={p.documents} />
            </Part>
            <EarlierChecks checks={p.verifications} />
          </>
        );
      }}
    </QueryState>
  );
}

function BusinessDetails({ id }: { id: string }) {
  const record = useBusinessRecord(id);
  return (
    <QueryState queries={[record]} skeleton={<DetailsSkeleton />}>
      {() => {
        const b = record.data!;
        return (
          <>
            <Part title="Owner">
              <Facts
                rows={[
                  ["Name", b.contact.fullName],
                  ...contactRows(b.contact),
                  ["Registered by", registeredBy(b)],
                ]}
              />
            </Part>
            <Part title="Business">
              <Facts
                rows={[
                  ["Category", b.category],
                  [
                    "Operating",
                    b.yearsOperating !== null && years(b.yearsOperating),
                  ],
                  ["Employees", b.employeeCount?.toString()],
                  ["Sells", b.products.join(", ")],
                  ["Challenge", b.mainChallenge],
                  ["About", b.description],
                ]}
              />
            </Part>
            <Part title="Documents">
              <Documents documents={b.documents} />
            </Part>
            <EarlierChecks checks={b.verifications} />
          </>
        );
      }}
    </QueryState>
  );
}

function EmployerDetails({ id }: { id: string }) {
  const record = useEmployerRecord(id);
  return (
    <QueryState queries={[record]} skeleton={<DetailsSkeleton />}>
      {() => {
        const e = record.data!;
        return (
          <>
            {e.contact && (
              <Part title="Contact person">
                <Facts
                  rows={[
                    ["Name", e.contact.fullName],
                    ...contactRows(e.contact),
                  ]}
                />
              </Part>
            )}
            <Part title="Employer">
              <Facts
                rows={[
                  ["Industry", e.industry],
                  ["Location", e.location],
                  ["Added", formatDate(e.createdAt)],
                  ["About", e.description],
                ]}
              />
            </Part>
            <EarlierChecks checks={e.verifications} />
          </>
        );
      }}
    </QueryState>
  );
}
