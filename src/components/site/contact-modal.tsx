"use client";
import { FormModal } from "@/components/ui/form-modal";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { joined } from "@/lib/format";
import type { EnquiryTarget } from "@/interfaces/public-actions.interface";
import { EnquiryForm } from "./enquiry-form";

export interface ContactTarget {
  name: string;
  target: EnquiryTarget;
}

/** For signed-in people: writes to a person or business, with their own name and email filled in. */
export function ContactModal({
  to,
  company,
  onClose,
}: {
  to: ContactTarget | null;
  /** Goes after the name of the person who writes. */
  company?: string;
  onClose: () => void;
}) {
  const { data: user } = useCurrentUser();
  return (
    <FormModal
      open={!!to}
      onClose={onClose}
      title={`Contact ${to?.name ?? ""}`}
      text="They answer to your email address."
    >
      {to && (
        <div className="overflow-y-auto px-5 py-5 sm:px-6">
          <EnquiryForm
            target={to.target}
            from={{
              name: joined(", ", user?.fullName, company).slice(0, 120),
              email: user?.email ?? "",
            }}
            onSent={onClose}
          />
        </div>
      )}
    </FormModal>
  );
}
