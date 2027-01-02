"use client";
import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { Tag } from "@/components/dashboard/parts";
import { textLink } from "@/components/site/section";
import { Button, ButtonLink } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { CutText } from "@/components/ui/tooltip";
import {
  useRemoveDocument,
  useUploadDocument,
} from "@/hooks/mutations/use-document-actions";
import { useOpenDocument } from "@/hooks/mutations/use-open-document";
import { countOf, documentTypes } from "@/lib/format";
import type { DocumentType } from "@/interfaces/document.interface";
import type { ApplicationRecord } from "@/interfaces/funding.interface";
import type { RecordDocument } from "@/interfaces/record.interface";
import { StepButtons, StepCard, stepHref } from "./apply-page";

const hints: Record<DocumentType, string> = {
  NATIONAL_ID: "A clear picture or scan of your ID.",
  CERTIFICATE: "A training or trade certificate.",
  BUSINESS_PROPOSAL:
    "What you do, what you will buy and how it will help. One or two pages is enough.",
  PROOF_OF_BUSINESS: "Something that shows your work is real and running.",
  EQUIPMENT_QUOTE:
    "The price from the seller, with their name and phone number.",
  SALES_RECORDS: "Your sales book, receipts or bank statement.",
  OTHER: "Any other document the programme asks for.",
};
const fileTypes = ["application/pdf", "image/jpeg", "image/png"];

/** Only what the programme asks for. Each file is saved as soon as it is chosen. */
export function DocumentsStep({ draft }: { draft: ApplicationRecord }) {
  const upload = useUploadDocument();
  const remove = useRemoveDocument();
  const open = useOpenDocument();
  const [removing, setRemoving] = useState<RecordDocument | null>(null);
  const asked = draft.programme.requiredDocuments;

  const add = (type: DocumentType, file: File) => {
    if (!fileTypes.includes(file.type))
      return toast.error("Choose a PDF, JPG or PNG file.");
    if (file.size > 5 * 1024 * 1024)
      return toast.error("The file must be under 5 MB.");
    upload.mutate(
      { type, file, fundingApplicationId: draft.id },
      { onSuccess: () => toast.success(`${documentTypes[type]} added.`) },
    );
  };

  return (
    <StepCard
      title="Add your documents"
      text={
        asked.length
          ? `This programme asks for ${countOf(asked.length, "document")}. PDF, JPG or PNG, up to 5 MB each.`
          : "This programme does not ask for documents."
      }
    >
      <ul className="mt-4 divide-y divide-line border-t border-line empty:hidden">
        {asked.map((type) => {
          const added = draft.documents.filter((d) => d.type === type);
          const name = documentTypes[type];
          return (
            <li
              key={type}
              className="flex flex-wrap items-center gap-x-4 gap-y-2.5 py-4"
            >
              <div className="min-w-0 basis-full sm:flex-1 sm:basis-0">
                <h3 className="text-[15px] font-semibold">{name}</h3>
                {!added.length && (
                  <p className="text-sm text-muted">{hints[type]}</p>
                )}
                {added.map((d) => (
                  <CutText key={d.id} className="text-sm text-muted">
                    {d.fileName}
                  </CutText>
                ))}
              </div>
              {added.length ? (
                <>
                  <Tag tone="good">Added</Tag>
                  <button
                    type="button"
                    aria-label={`Open ${name}`}
                    disabled={open.isPending}
                    onClick={() => open.mutate(added[0].id)}
                    className={`${textLink} text-[15px]`}
                  >
                    Open
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${name}`}
                    onClick={() => setRemoving(added[0])}
                    className={`${textLink} text-[15px]`}
                  >
                    Remove
                  </button>
                </>
              ) : (
                <>
                  <Tag tone="now">Needed</Tag>
                  <ChooseFile
                    name={name}
                    pending={upload.isPending && upload.variables.type === type}
                    disabled={upload.isPending}
                    onChoose={(file) => add(type, file)}
                  />
                </>
              )}
            </li>
          );
        })}
      </ul>
      <StepButtons>
        <ButtonLink href={stepHref(draft.id, "money")} variant="outline">
          Back
        </ButtonLink>
        <ButtonLink href={stepHref(draft.id, "check")}>Continue</ButtonLink>
      </StepButtons>
      <ConfirmModal
        open={!!removing}
        title="Remove this document?"
        text={`${removing?.fileName ?? "The file"} will be deleted. You can add another one.`}
        confirmLabel="Remove"
        danger
        pending={remove.isPending}
        onClose={() => setRemoving(null)}
        onConfirm={() =>
          removing &&
          remove.mutate(removing.id, {
            onSuccess: () => {
              toast.success("Document removed.");
              setRemoving(null);
            },
          })
        }
      />
    </StepCard>
  );
}

function ChooseFile({
  name,
  pending,
  disabled,
  onChoose,
}: {
  name: string;
  pending: boolean;
  disabled: boolean;
  onChoose: (file: File) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <input
        ref={input}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        aria-label={`File for ${name}`}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          // The same file can then be chosen again after an error.
          e.target.value = "";
          if (file) onChoose(file);
        }}
      />
      <Button
        type="button"
        variant="outline"
        icon={Upload}
        aria-label={`Choose file: ${name}`}
        pending={pending}
        disabled={disabled}
        onClick={() => input.current?.click()}
      >
        Choose file
      </Button>
    </>
  );
}
