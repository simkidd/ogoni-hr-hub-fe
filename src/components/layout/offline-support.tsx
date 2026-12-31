"use client";
import { useEffect } from "react";
import { toast } from "sonner";
import "@/stores/install.store"; // listens for the install prompt on every page

const showOffline = () =>
  toast.error("You are offline. This page will load when you are back.", {
    id: "offline",
    duration: Infinity,
  });
const hideOffline = () => toast.dismiss("offline");

/** Says when the connection is lost, and turns on public/sw.js for pages that cannot open without one. */
export function OfflineSupport() {
  useEffect(() => {
    if (!navigator.onLine) showOffline();
    window.addEventListener("offline", showOffline);
    window.addEventListener("online", hideOffline);
    return () => {
      window.removeEventListener("offline", showOffline);
      window.removeEventListener("online", hideOffline);
    };
  }, []);

  useEffect(() => {
    // In local development it would hide a stopped server behind the offline page.
    if (process.env.NODE_ENV !== "production") return;
    // Without it the site works as before, so a failure needs no message.
    navigator.serviceWorker
      ?.register("/sw.js", { updateViaCache: "none" })
      .catch(() => {});
  }, []);
  return null;
}
