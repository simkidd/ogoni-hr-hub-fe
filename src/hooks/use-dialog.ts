import { useEffect, useRef, type SyntheticEvent } from "react";
import { showToastsIn } from "@/components/ui/toaster";

/** Opens and closes a `<dialog>` that covers the page. Spread the result on it. Focus goes back to where it was after it closes. */
export function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!open) return dialog.close();
    dialog.showModal();
    return showToastsIn(dialog);
  }, [open]);
  return {
    ref,
    // React also sends this event here when a dialog inside this one closes.
    onClose: (e: SyntheticEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
  };
}
