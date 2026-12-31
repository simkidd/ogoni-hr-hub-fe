"use client";
import { useDialog } from "@/hooks/use-dialog";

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
  const dialog = useDialog(open, onClose);
  return (
    <dialog
      {...dialog}
      className="m-auto w-[min(440px,90vw)] border border-line p-6"
    >
      <h2 className="mb-3 text-xl font-bold">{title}</h2>
      {children}
      <button className="mt-4 underline" onClick={onClose}>
        Close
      </button>
    </dialog>
  );
}
