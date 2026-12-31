"use client";
import { useEffect, useRef } from "react";
import { toast, Toaster as Sonner } from "sonner";

/** The open dialogs, the newest last. */
const dialogs: HTMLDialogElement[] = [];
let home: HTMLElement | null = null;
let messages: HTMLElement | null = null;

const showOnTop = () => {
  if (messages) (dialogs.at(-1) ?? home)?.append(messages);
};

/** An open dialog covers the whole page, whatever the z-index, so the messages move into it. Call the result when it closes. */
export function showToastsIn(dialog: HTMLDialogElement) {
  dialogs.push(dialog);
  showOnTop();
  return () => {
    dialogs.splice(dialogs.lastIndexOf(dialog), 1);
    showOnTop();
    if (dialogs.length) return;
    // What went wrong in a closed dialog no longer matters. "You are offline" stays.
    for (const t of toast.getToasts())
      if ("type" in t && t.type === "error" && t.duration !== Infinity)
        toast.dismiss(t.id);
  };
}

/** Shows messages sent with `toast` from "sonner": the result of anything a person does. Only the root layout needs it. */
export function Toaster() {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    home = outer.current;
    messages = inner.current;
    showOnTop();
  }, []);
  return (
    // Only the inner one moves, so React always finds the outer one in its place.
    <div ref={outer}>
      <div ref={inner}>
        <Sonner
          position="top-right"
          duration={6000}
          closeButton
          style={{ fontFamily: "inherit" }}
          toastOptions={{
            classNames: {
              toast: "!rounded !border-rule !bg-white !text-ink !text-sm",
              success: "[&_[data-icon]]:!text-forest",
              error: "!border-red-300 [&_[data-icon]]:!text-red-700",
            },
          }}
        />
      </div>
    </div>
  );
}
