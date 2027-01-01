"use client";
import { AnswerButtons } from "@/components/dashboard/mentoring";
import { requestStatuses } from "@/components/dashboard/mentors";
import { Initials, Tag } from "@/components/dashboard/parts";
import {
  Facts,
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { textLink } from "@/components/site/section";
import { Drawer } from "@/components/ui/drawer";
import { recently } from "@/lib/format";
import type { AdviceRequest } from "@/interfaces/mentorship.interface";

/** Those who wait come first, the longest waiting at the top. The rest are newest first. */
export const byNeed = (a: AdviceRequest, b: AdviceRequest) => {
  const waits = (r: AdviceRequest) => r.status === "PENDING";
  if (waits(a) !== waits(b)) return waits(a) ? -1 : 1;
  return waits(a)
    ? a.createdAt.localeCompare(b.createdAt)
    : b.createdAt.localeCompare(a.createdAt);
};

/** One person who asked for advice. It stays open after an answer, to show their phone and email. */
export const AdvicePanel = ({
  request: r,
  onClose,
}: {
  request: AdviceRequest | null;
  onClose: () => void;
}) => (
  <Drawer open={!!r} onClose={onClose} label="Request for advice">
    {r && (
      <>
        <PanelHead
          icon={<Initials name={r.mentee.name} />}
          title={r.mentee.name}
          text={`Asked ${recently(r.createdAt)}`}
          onClose={onClose}
        />
        <PanelBody>
          <Part title="Wants advice on">
            <div className="flex items-start justify-between gap-4">
              <p className="min-w-0 break-words">{r.topic}</p>
              <Tag tone={requestStatuses[r.status][1]}>
                {requestStatuses[r.status][0]}
              </Tag>
            </div>
          </Part>
          {r.message && (
            <Part title="Message">
              <p className="break-words whitespace-pre-line">{r.message}</p>
            </Part>
          )}
          {r.status === "PENDING" && (
            <Part title="If you accept">
              <p>
                You will both see each other’s full name, phone number and
                email. You can end the mentoring at any time.
              </p>
            </Part>
          )}
          {r.status === "ACCEPTED" && (
            <Part title="Contact">
              <Facts
                rows={[
                  [
                    "Phone",
                    r.mentee.phone && (
                      <a href={`tel:${r.mentee.phone}`} className={textLink}>
                        {r.mentee.phone}
                      </a>
                    ),
                  ],
                  [
                    "Email",
                    r.mentee.email && (
                      <a href={`mailto:${r.mentee.email}`} className={textLink}>
                        {r.mentee.email}
                      </a>
                    ),
                  ],
                ]}
              />
            </Part>
          )}
        </PanelBody>
        {(r.status === "PENDING" || r.status === "ACCEPTED") && (
          <div className="flex gap-2.5 border-t border-rule px-5 py-4 sm:px-6">
            <AnswerButtons request={r} />
          </div>
        )}
      </>
    )}
  </Drawer>
);
