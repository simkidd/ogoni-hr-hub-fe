"use client";
import { useDialog } from "@/hooks/use-dialog";
import { MODAL_TOASTER, Toaster } from "./toaster";

const sides = {
  left: "right-auto left-0 w-[min(288px,85vw)]",
  right: "right-0 left-auto w-[min(480px,100vw)]",
};

/** A panel over one side of the screen. Escape and a tap outside close it. */
export function Drawer({
  open,
  onClose,
  label,
  side = "right",
  className = "bg-white text-ink",
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  side?: keyof typeof sides;
  className?: string;
  children: React.ReactNode;
}) {
  const dialog = useDialog(open, onClose);
  return (
    <dialog
      {...dialog}
      aria-label={label}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`fixed inset-y-0 m-0 h-dvh max-h-none max-w-none flex-col backdrop:bg-ink/45 open:flex ${sides[side]} ${className}`}
    >
      {open && (
        <>
          {children}
          <Toaster id={MODAL_TOASTER} />
        </>
      )}
    </dialog>
  );
}
