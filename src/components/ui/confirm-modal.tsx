"use client";
import { useId } from "react";
import { useDialog } from "@/hooks/use-dialog";
import { Button } from "./button";
import { MODAL_TOASTER, Toaster } from "./toaster";

/** Asks before something that is hard to undo. Cancel comes first, so it has the focus. */
export function ConfirmModal({
  open,
  title,
  text,
  confirmLabel,
  danger = false,
  pending = false,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  text: string;
  confirmLabel: string;
  /** Red button, for taking something away. */
  danger?: boolean;
  pending?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const dialog = useDialog(open, onClose);
  const id = useId();
  return (
    <dialog
      {...dialog}
      role="alertdialog"
      aria-labelledby={`${id}title`}
      aria-describedby={`${id}text`}
      onCancel={(e) => pending && e.preventDefault()}
      className="m-auto w-[min(420px,calc(100vw-32px))] rounded bg-white p-6 text-left text-ink backdrop:bg-ink/45"
    >
      <h2
        id={`${id}title`}
        className="font-display text-[22px] leading-tight font-semibold tracking-[-0.02em]"
      >
        {title}
      </h2>
      <p id={`${id}text`} className="mt-2 text-[15px] text-muted">
        {text}
      </p>
      <div className="mt-6 flex justify-end gap-2.5">
        <Button
          type="button"
          variant="outline"
          disabled={pending}
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant={danger ? "danger" : "forest"}
          pending={pending}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </div>
      {open && <Toaster id={MODAL_TOASTER} />}
    </dialog>
  );
}
