import { toast } from "sonner";
import { create } from "zustand";

/** Sent by Chrome, Edge and similar browsers when the site can be installed. TypeScript has no type for it. */
interface InstallPrompt extends Event {
  prompt: () => Promise<unknown>;
}
/** Where the Share button is: under three dots, at the bottom, beside the address or in the browser's menu. Apps such as Facebook cannot install at all. */
export type InstallSteps = "dots" | "bottom" | "address" | "menu" | "in-app";

interface InstallState {
  prompt: InstallPrompt | null;
  /** For browsers without a prompt: which steps to show people. */
  steps: InstallSteps | null;
  /** The banner stays away for a while after someone closes or uses it. */
  hideBanner: boolean;
}
export const useInstallStore = create<InstallState>(() => ({
  prompt: null,
  steps: null,
  hideBanner: true,
}));

const HIDDEN_KEY = "ogoni-install-hidden-until";
const HIDE_FOR = 30 * 24 * 60 * 60 * 1000; // 30 days

export function hideInstallBanner() {
  useInstallStore.setState({ hideBanner: true });
  try {
    localStorage.setItem(HIDDEN_KEY, String(Date.now() + HIDE_FOR));
  } catch {
    // Storage can be turned off. The banner then only stays away until the next page load.
  }
}

function bannerIsHidden() {
  try {
    return Number(localStorage.getItem(HIDDEN_KEY)) > Date.now();
  } catch {
    return false;
  }
}

function findSteps(): InstallSteps | null {
  const agent = navigator.userAgent;
  const installed =
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in navigator && navigator.standalone === true);
  if (installed) return null;
  if (/FBAN|FBAV|FB_IAB|Instagram/.test(agent)) return "in-app";
  // An iPad calls itself a Mac, but Macs have no touch screen.
  const tablet =
    /iPad/.test(agent) ||
    (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);
  if (!tablet && !/iPhone|iPod/.test(agent)) return null;
  if (/FxiOS|EdgiOS|OPT\//.test(agent)) return "menu";
  if (tablet || /CriOS/.test(agent)) return "address";
  // Safari moved Share under three dots in version 26.
  return Number(/Version\/(\d+)/.exec(agent)?.[1]) >= 26 ? "dots" : "bottom";
}

// Listens from the start, because the browser can send this before any page is ready.
if (typeof window !== "undefined") {
  useInstallStore.setState({
    steps: findSteps(),
    hideBanner: bannerIsHidden(),
  });
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault(); // our link opens it instead of the browser's own banner
    useInstallStore.setState({ prompt: event as InstallPrompt });
  });
  window.addEventListener("appinstalled", () => {
    useInstallStore.setState({ prompt: null });
    toast.success(
      /Android/.test(navigator.userAgent)
        ? "Installed. Open it from your home screen."
        : "Installed. You can open it like any other app.",
    );
  });
}
