import { create } from "zustand";

/** Sent by Chrome, Edge and similar browsers when the site can be installed. TypeScript has no type for it. */
interface InstallPrompt extends Event {
  prompt: () => Promise<unknown>;
}
interface InstallState {
  prompt: InstallPrompt | null;
  /** iPhones and iPads have no prompt, so people are shown the steps. */
  needsSteps: boolean;
}
export const useInstallStore = create<InstallState>(() => ({
  prompt: null,
  needsSteps: false,
}));

// Listens from the start, because the browser can send this before any page is ready.
if (typeof window !== "undefined") {
  const installed = window.matchMedia("(display-mode: standalone)").matches;
  // An iPad calls itself a Mac, but Macs have no touch screen.
  const apple =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  useInstallStore.setState({ needsSteps: apple && !installed });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault(); // our link opens it instead of the browser's own banner
    useInstallStore.setState({ prompt: event as InstallPrompt });
  });
  window.addEventListener("appinstalled", () =>
    useInstallStore.setState({ prompt: null }),
  );
}
