"use client";
import { Toaster as Sonner } from "sonner";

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
