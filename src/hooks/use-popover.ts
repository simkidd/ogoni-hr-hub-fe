import { useEffect, useRef, useState, type FocusEvent } from "react";

/** A small menu under or above a button. Closes on a tap outside, Escape, or tabbing past the end. `box` goes around the button and the menu. */
export function usePopover() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    // Not "click": iPhones do not send one for a tap on plain page content.
    const onPointer = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      // With a modal open, Escape closes only that.
      if (e.key !== "Escape" || document.querySelector("dialog[open]")) return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return {
    open,
    toggle: () => setOpen(!open),
    close: () => setOpen(false),
    box,
    button,
    onBlur: (e: FocusEvent<HTMLElement>) => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
        setOpen(false);
    },
  };
}
