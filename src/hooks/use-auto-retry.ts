import { usePathname } from "next/navigation";
import { useEffect } from "react";

const EVERY = 3000;
const GIVE_UP = 60_000;
/** Kept outside the component, because every failed try shows the error page anew. */
let trouble = { path: "", since: 0 };

/** Loads a failed page again by itself for about a minute, for example while the API restarts. */
export function useAutoRetry(error: Error, retry: () => void) {
  const path = usePathname();
  useEffect(() => {
    const now = Date.now();
    // Another page, or the same page much later, starts a new minute.
    if (trouble.path !== path || now - trouble.since > 5 * GIVE_UP)
      trouble = { path, since: now };
    if (now - trouble.since > GIVE_UP) return;
    const timer = setTimeout(retry, EVERY);
    return () => clearTimeout(timer);
  }, [error, path, retry]);
}
