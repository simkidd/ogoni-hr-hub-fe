"use client";
import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { isRestarting } from "@/lib/api-error";

/** Every failed save or submit shows here, so forms do not show errors themselves. */
const showError = ({ message }: Error) =>
  toast.error(message, {
    id: message, // the same error twice shows once
  });

/** Waits about a minute for an API that is restarting. Other errors get one more try. */
const retry = (failures: number, error: Error) =>
  failures < (isRestarting(error) ? 14 : 1);
const retryDelay = (failures: number) => Math.min(1000 * 2 ** failures, 5000);

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        mutationCache: new MutationCache({ onError: showError }),
        defaultOptions: { queries: { staleTime: 30_000, retry, retryDelay } },
      }),
  );
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
