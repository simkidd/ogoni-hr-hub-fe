"use client";
import { Button } from "@/components/ui/button";
import { MODAL_TOASTER, Toaster } from "@/components/ui/toaster";
import { useDialog } from "@/hooks/use-dialog";
import { PanelHead } from "./record-parts";

/** A form in the middle of the screen. A click beside it does not close it, so nothing typed is lost by accident. */
export function FormModal({
  open,
  onClose,
  title,
  text,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  const dialog = useDialog(open, onClose);
  return (
    <dialog
      {...dialog}
      aria-label={title}
      className="m-auto max-h-[calc(100dvh-32px)] w-[min(720px,calc(100vw-32px))] max-w-none flex-col rounded bg-white text-ink backdrop:bg-ink/45 open:flex"
    >
      {open && (
        <>
          <PanelHead title={title} text={text} onClose={onClose} />
          {children}
          <Toaster id={MODAL_TOASTER} />
        </>
      )}
    </dialog>
  );
}

/** The fields in two columns, then the buttons, which stay in view. */
export const ModalForm = ({
  submitLabel,
  pending,
  onSubmit,
  onCancel,
  children,
}: {
  submitLabel: string;
  pending: boolean;
  onSubmit: React.FormEventHandler;
  onCancel: () => void;
  children: React.ReactNode;
}) => (
  <form noValidate onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
    <div className="grid items-start gap-4.5 overflow-y-auto px-5 py-5 sm:grid-cols-2 sm:px-6">
      {children}
    </div>
    <div className="flex justify-end gap-2.5 border-t border-rule px-5 py-4 sm:px-6">
      <Button type="button" variant="outline" onClick={onCancel}>
        Cancel
      </Button>
      <Button pending={pending}>{submitLabel}</Button>
    </div>
  </form>
);
