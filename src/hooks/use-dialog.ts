import { useEffect, useRef, type SyntheticEvent } from "react";
import { clearModalToasts } from "@/components/ui/toaster";

/** Opens and closes a `<dialog>` that covers the page. Spread the result on it. Focus goes back to where it was after it closes. */
export function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) ref.current?.showModal();
    else {
      ref.current?.close();
      if (!document.querySelector("dialog[open]")) clearModalToasts();
    }
  }, [open]);
  return {
    ref,
    // React also sends this event here when a dialog inside this one closes.
    onClose: (e: SyntheticEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
  };
}
