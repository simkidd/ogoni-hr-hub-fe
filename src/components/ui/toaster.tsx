"use client";
import { Toaster as Sonner } from "sonner";

/** Shows messages sent with `toast` from "sonner". Use them when the screen that saved something closes. Errors stay beside the form. */
export const Toaster = () => (
  <Sonner
    position="bottom-right"
    style={{ fontFamily: "inherit" }}
    toastOptions={{
      classNames: {
        toast: "!rounded !border-rule !bg-white !text-ink !text-sm",
        icon: "!text-forest",
      },
    }}
  />
);
