"use client";
import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { MODAL_TOASTER } from "@/components/ui/toaster";

/** Every failed save or submit shows here, so forms do not show errors themselves. */
const showError = ({ message }: Error) =>
  toast.error(message, {
    id: message, // the same error twice shows once
    // An open modal covers the normal toasts.
    toasterId: document.querySelector("dialog[open]")
      ? MODAL_TOASTER
      : undefined,
  });

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        mutationCache: new MutationCache({ onError: showError }),
        defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
      }),
  );
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
