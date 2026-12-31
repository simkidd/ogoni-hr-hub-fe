"use client";
import { Download } from "lucide-react";
import { useState } from "react";
import { FormModal } from "@/components/ui/form-modal";
import { useInstallStore } from "@/stores/install.store";

const steps = [
  "Tap the Share button in your browser.",
  "Choose “Add to Home Screen”.",
  "Tap “Add”.",
];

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
  const { prompt, needsSteps } = useInstallStore();
  const [showSteps, setShowSteps] = useState(false);
  if (!prompt && !needsSteps) return null;

  const install = () => {
    if (!prompt) return setShowSteps(true);
    // The browser accepts each prompt once.
    useInstallStore.setState({ prompt: null });
    void prompt.prompt();
  };
  return (
    <>
      <button
        type="button"
        onClick={install}
        title={narrow ? "Install app" : undefined}
        className={className}
      >
        {icon && (
          <Download
            aria-hidden
            className="size-5 shrink-0"
            strokeWidth={1.75}
          />
        )}
        <span className={narrow ? "sr-only" : ""}>Install app</span>
      </button>
      <FormModal
        open={showSteps}
        onClose={() => setShowSteps(false)}
        title="Install the app"
        text="It opens from your home screen, like any other app."
      >
        <ol className="grid list-decimal gap-3 py-5 pr-5 pl-10 text-[15px] sm:pl-11">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </FormModal>
    </>
  );
}
