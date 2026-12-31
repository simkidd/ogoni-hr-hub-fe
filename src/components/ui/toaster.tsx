"use client";
import { toast, Toaster as Sonner } from "sonner";

/** Where to send a message that must show above an open modal. */
export const MODAL_TOASTER = "modal";

/** For `toasterId`: the toaster of the open modal, because the modal covers the normal one. */
export const openToaster = () =>
  document.querySelector("dialog[open]") ? MODAL_TOASTER : undefined;

/** Without this, a message from a closed modal shows again in the next one. */
export const clearModalToasts = () => {
  for (const t of toast.getToasts())
    if ("toasterId" in t && t.toasterId === MODAL_TOASTER) toast.dismiss(t.id);
};

/** Shows messages sent with `toast` from "sonner": the result of anything a person does. `id` is for the one inside `Modal`. */
export const Toaster = ({ id }: { id?: string }) => (
  <Sonner
    id={id}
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
);
