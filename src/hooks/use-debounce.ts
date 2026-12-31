import { useEffect, useState } from "react";

/** The value, once it has stopped changing for `delay` milliseconds. Use it before asking the API for what someone types. */
export function useDebounce<T>(value: T, delay = 400): T {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return settled;
}
