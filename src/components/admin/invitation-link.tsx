"use client";
import { toast } from "sonner";
import {
  PanelBody,
  PanelHead,
  Part,
} from "@/components/dashboard/record-parts";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { STAFF_JOIN } from "@/lib/roles";

/** Shown when an invitation could not be emailed, so the administrator can pass the link on. */
export function InvitationLink({
  email,
  token,
  onClose,
}: {
  email: string;
  token: string;
  onClose: () => void;
}) {
  const link = `${window.location.origin}${STAFF_JOIN}?token=${encodeURIComponent(token)}`;
  return (
    <>
      <PanelHead
        title="Send this link"
        text={`Only for ${email}`}
        onClose={onClose}
      />
      <PanelBody>
        <Part>
          <p>
            The invitation is ready, but the email was not sent. Send the link
            yourself. It works once, for 7 days, and is not shown again.
          </p>
          <div className="mt-4 grid gap-4">
            <Field
              label="Link"
              value={link}
              readOnly
              onFocus={(e) => e.target.select()}
            />
            <Button
              type="button"
              onClick={() =>
                navigator.clipboard.writeText(link).then(
                  () => toast.success("Link copied."),
                  () => toast.error("Could not copy. Select the link instead."),
                )
              }
            >
              Copy link
            </Button>
          </div>
        </Part>
      </PanelBody>
    </>
  );
}
