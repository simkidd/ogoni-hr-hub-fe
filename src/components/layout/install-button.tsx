"use client";
import {
  Download,
  Ellipsis,
  Globe,
  Share,
  SquarePlus,
  X,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/ui/form-modal";
import {
  hideInstallBanner,
  useInstallStore,
  type InstallSteps,
} from "@/stores/install.store";
import { Tooltip } from "@/components/ui/tooltip";

type Step = [text: string, Icon?: LucideIcon];

const addIt: Step[] = [
  ["Scroll down and choose “Add to Home Screen”", SquarePlus],
  ["Tap “Add”"],
];
const guides: Record<InstallSteps, Step[]> = {
  dots: [["Tap the three dots", Ellipsis], ["Tap Share", Share], ...addIt],
  bottom: [["Tap Share at the bottom of the screen", Share], ...addIt],
  address: [["Tap Share, beside the web address", Share], ...addIt],
  menu: [["Open your browser’s menu and tap Share", Share], ...addIt],
  "in-app": [
    ["Tap the three dots", Ellipsis],
    ["Choose “Open in browser” or “Open in external browser”", Globe],
    ["Sign in there, then tap “Install”", Download],
  ],
};

const copyLink = () =>
  navigator.clipboard.writeText(window.location.origin).then(
    () => toast.success("Link copied. Paste it in Safari or Chrome."),
    () => toast.error("The link could not be copied."),
  );

function InstallStepsModal({
  steps,
  open,
  onClose,
}: {
  steps: InstallSteps;
  open: boolean;
  onClose: () => void;
}) {
  const inApp = steps === "in-app";
  return (
    <FormModal
      open={open}
      onClose={onClose}
      title="Install the app"
      text={
        inApp
          ? "Facebook and Instagram can’t install apps. Open this page in your browser first."
          : "It opens from your home screen, like any other app."
      }
    >
      <ol className="overflow-y-auto px-5 py-1.5 sm:px-6">
        {guides[steps].map(([text, Icon], i) => (
          <li
            key={text}
            className="flex min-h-15 items-center gap-3 border-b border-line py-2 text-[15px] leading-snug last:border-0"
          >
            <span
              aria-hidden
              className="grid size-6.5 shrink-0 place-items-center rounded-full bg-mint text-sm font-semibold text-forest"
            >
              {i + 1}
            </span>
            <span className="flex-1">{text}</span>
            {Icon && (
              <span
                aria-hidden
                className="grid size-10 shrink-0 place-items-center rounded border border-rule text-forest"
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
            )}
          </li>
        ))}
      </ol>
      {inApp && (
        <div className="flex items-center justify-between gap-3 border-t border-rule px-5 py-4 sm:px-6">
          <p className="text-sm text-muted">
            Not there? Copy the link and open it in Safari or Chrome.
          </p>
          <Button
            type="button"
            variant="outline"
            className="shrink-0"
            onClick={() => void copyLink()}
          >
            Copy link
          </Button>
        </div>
      )}
    </FormModal>
  );
}

/** What the button and the banner share. `modal` must be on the page for browsers that need the steps. */
function useInstall() {
  const { prompt, steps } = useInstallStore();
  const [showSteps, setShowSteps] = useState(false);
  return {
    possible: !!(prompt || steps),
    install: () => {
      hideInstallBanner();
      if (!prompt) return setShowSteps(true);
      // The browser accepts each prompt once.
      useInstallStore.setState({ prompt: null });
      void prompt.prompt();
    },
    modal: steps && (
      <InstallStepsModal
        steps={steps}
        open={showSteps}
        onClose={() => setShowSteps(false)}
      />
    ),
  };
}

/** Shows only where the app can be installed and is not yet. `icon` adds the icon, `narrow` leaves only that. */
export function InstallButton({
  className,
  icon = false,
  narrow = false,
}: {
  className: string;
  icon?: boolean;
  narrow?: boolean;
}) {
  const { possible, install, modal } = useInstall();
  if (!possible) return null;
  return (
    <>
      <Tooltip text={narrow ? "Install app" : undefined} side="right">
        <button type="button" onClick={install} className={className}>
          {icon && (
            <Download
              aria-hidden
              className="size-5 shrink-0"
              strokeWidth={1.75}
            />
          )}
          <span className={narrow ? "sr-only" : ""}>Install app</span>
        </button>
      </Tooltip>
      {modal}
    </>
  );
}

/** Phones and tablets: invites people to install the app. Goes after `<main>` on the first page of a dashboard, so it never covers a form. */
export function InstallBanner({
  text,
  className,
}: {
  text: string;
  /** How far from the bottom. */
  className: string;
}) {
  const { possible, install, modal } = useInstall();
  const hidden = useInstallStore((s) => s.hideBanner);
  if (!possible) return null;
  return (
    <>
      {!hidden && (
        <aside
          aria-label="Install the app"
          className={`fixed inset-x-3 z-10 mx-auto flex max-w-md items-center gap-2.5 rounded-lg border border-rule bg-white py-3 pr-1 pl-3 shadow-lg lg:hidden ${className}`}
        >
          <Image
            src="/icons/app-192.png"
            alt=""
            width={40}
            height={40}
            className="shrink-0 rounded-lg border border-line"
          />
          <div className="min-w-0 flex-1">
            <p className="font-display text-[15px] font-semibold text-forest">
              Install the app
            </p>
            <p className="text-[13px] leading-snug text-muted">{text}</p>
          </div>
          <Button
            type="button"
            variant="forest"
            onClick={install}
            className="shrink-0 gap-1.5"
          >
            <Download aria-hidden className="size-4" strokeWidth={2} />
            Install
          </Button>
          <button
            type="button"
            onClick={hideInstallBanner}
            aria-label="Not now"
            className="grid size-10 shrink-0 place-items-center rounded text-muted hover:bg-sage hover:text-ink"
          >
            <X aria-hidden className="size-4.5" />
          </button>
        </aside>
      )}
      {modal}
    </>
  );
}
