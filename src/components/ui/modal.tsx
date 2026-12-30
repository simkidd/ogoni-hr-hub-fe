"use client";
import { useEffect, useRef } from "react";
import { Toaster } from "./toaster";

export const MODAL_TOASTER = "modal";

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      className="m-auto w-[min(440px,90vw)] border border-line p-6"
    >
      <h2 className="mb-3 text-xl font-bold">{title}</h2>
      {children}
      <button className="mt-4 underline" onClick={onClose}>
        Close
      </button>
      {open && <Toaster id={MODAL_TOASTER} />}
    </dialog>
  );
}
