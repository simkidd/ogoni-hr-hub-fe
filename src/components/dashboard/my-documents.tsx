"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Upload } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { textLink } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Field, Select } from "@/components/ui/field";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import { QueryState } from "@/components/ui/query-state";
import {
  useRemoveDocument,
  useUploadDocument,
} from "@/hooks/mutations/use-document-actions";
import { useOpenDocument } from "@/hooks/mutations/use-open-document";
import { useMyDocuments } from "@/hooks/queries/use-documents";
import { documentTypes, recently } from "@/lib/format";
import type { MyDocument } from "@/interfaces/document.interface";
import { Box } from "./parts";
import { CutText } from "@/components/ui/tooltip";

/** Certificates and ID, for the officer who checks this person. Employers do not see them. */
export function MyDocuments() {
  const documents = useMyDocuments();
  const open = useOpenDocument();
  const remove = useRemoveDocument();
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<MyDocument | null>(null);
  const close = () => setAdding(false);
  return (
    <Box title="Certificates and ID">
      <p className="text-[15px] text-muted">
        They help an officer approve you. Employers do not see them.
      </p>
      <QueryState queries={[documents]}>
        {() => {
          const mine = documents.data!.filter(
            (d) => !d.businessId && !d.fundingApplicationId,
          );
          return (
            <ul className="mt-3 divide-y divide-line border-y border-line empty:hidden">
              {mine.map((d) => (
                <li key={d.id} className="flex items-start gap-3 py-3">
                  <FileText
                    aria-hidden
                    className="mt-0.5 size-5 shrink-0"
                    strokeWidth={1.75}
                  />
                  <div className="min-w-0 flex-1 text-[15px]">
                    <p className="font-semibold">{documentTypes[d.type]}</p>
                    <CutText className="text-sm text-muted">
                      {d.fileName}
                    </CutText>
                    <p className="text-sm text-muted">
                      {d.status === "VERIFIED"
                        ? "Checked"
                        : `Sent ${recently(d.createdAt)}`}
                    </p>
                    <p className="mt-1 flex gap-5">
                      <button
                        type="button"
                        aria-label={`Open ${d.fileName}`}
                        disabled={open.isPending}
                        onClick={() => open.mutate(d.id)}
                        className={textLink}
                      >
                        Open
                      </button>
                      {d.status !== "VERIFIED" && (
                        <button
                          type="button"
                          aria-label={`Delete ${d.fileName}`}
                          onClick={() => setRemoving(d)}
                          className={textLink}
                        >
                          Delete
                        </button>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          );
        }}
      </QueryState>
      <Button
        type="button"
        variant="outline"
        icon={Upload}
        className="mt-4"
        onClick={() => setAdding(true)}
      >
        Add a document
      </Button>
      <FormModal
        open={adding}
        onClose={close}
        title="Add a document"
        text="A PDF, JPG or PNG file, up to 5 MB."
      >
        <UploadForm onClose={close} />
      </FormModal>
      <ConfirmModal
        open={!!removing}
        title="Delete this document?"
        text={`${removing?.fileName ?? "The file"} will be removed. You can add it again later.`}
        confirmLabel="Delete"
        danger
        pending={remove.isPending}
        onClose={() => setRemoving(null)}
        onConfirm={() =>
          removing &&
          remove.mutate(removing.id, {
            onSuccess: () => {
              toast.success("Document deleted.");
              setRemoving(null);
            },
          })
        }
      />
    </Box>
  );
}

const fileTypes = ["application/pdf", "image/jpeg", "image/png"];
const schema = z.object({
  type: z.enum(["CERTIFICATE", "NATIONAL_ID", "OTHER"]),
  // The browser gives a list, with one file at most.
  files: z
    .custom<FileList>()
    .refine((files) => files?.length === 1, "Choose a file.")
    .refine(
      (files) => !files?.length || fileTypes.includes(files[0].type),
      "Choose a PDF, JPG or PNG file.",
    )
    .refine(
      (files) => !files?.length || files[0].size <= 5 * 1024 * 1024,
      "The file must be under 5 MB.",
    ),
});

function UploadForm({ onClose }: { onClose: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { type: "CERTIFICATE" },
  });
  const upload = useUploadDocument();
  return (
    <ModalForm
      submitLabel="Add document"
      submitIcon={Upload}
      pending={upload.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit(({ type, files }) =>
        upload.mutate(
          { type, file: files[0] },
          {
            onSuccess: () => {
              toast.success("Document added.");
              onClose();
            },
          },
        ),
      )}
    >
      <Select label="What is it?" {...register("type")}>
        {(["CERTIFICATE", "NATIONAL_ID", "OTHER"] as const).map((type) => (
          <option key={type} value={type}>
            {documentTypes[type]}
          </option>
        ))}
      </Select>
      <Field
        label="File"
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        error={errors.files?.message}
        {...register("files")}
      />
    </ModalForm>
  );
}
