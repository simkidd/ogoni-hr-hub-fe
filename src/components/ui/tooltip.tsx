"use client";
import * as Radix from "@radix-ui/react-tooltip";
import { createContext, useContext, useRef, useState } from "react";

const InDashboard = createContext(false);

/** Turns tooltips on for everything inside. Each dashboard has one, and the public pages have none. */
export const TooltipProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <InDashboard value={true}>
    <Radix.Provider delayDuration={300}>{children}</Radix.Provider>
  </InDashboard>
);

/**
 * Shows `text` beside one element when the mouse rests on it or the keyboard reaches it. Phones have neither, so
 * an icon still needs its own name in an `aria-label`.
 */
export function Tooltip({
  text,
  side = "top",
  onlyIfCut = false,
  children,
}: {
  /** Nothing shows without it. */
  text?: string;
  side?: "top" | "right" | "bottom";
  /** For text that ends in "…" when there is no room: shows only then. */
  onlyIfCut?: boolean;
  children: React.ReactElement;
}) {
  const on = useContext(InDashboard);
  const target = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  // An open dialog covers the whole page, so the tooltip must be inside it.
  const [dialog, setDialog] = useState<HTMLElement | null>(null);
  if (!on || !text) return children;

  const change = (next: boolean) => {
    const el = target.current;
    if (next && onlyIfCut && el && el.scrollWidth <= el.clientWidth) return;
    setDialog(el?.closest("dialog") ?? null);
    setOpen(next);
  };
  return (
    <Radix.Root open={open} onOpenChange={change}>
      <Radix.Trigger
        ref={target}
        asChild
        // Focus also comes back here when a dialog closes. Only the keyboard should open it.
        onFocus={(e) => {
          if (!e.currentTarget.matches(":focus-visible")) e.preventDefault();
        }}
      >
        {children}
      </Radix.Trigger>
      <Radix.Portal container={dialog}>
        <Radix.Content
          side={side}
          // The arrow adds 5 more. Those on the right belong to the side menu, and start outside it.
          sideOffset={side === "right" ? 11 : 2}
          collisionPadding={8}
          className="z-50 max-w-64 rounded bg-ink px-2.5 py-1.5 text-[13px] leading-snug font-medium break-words text-white shadow-[0_4px_12px_rgb(32_42_37/0.2)]"
        >
          {text}
          <Radix.Arrow className="fill-ink" />
        </Radix.Content>
      </Radix.Portal>
    </Radix.Root>
  );
}

/** One line of text. When it does not fit, resting on it shows all of it. */
export const CutText = ({
  as: Tag = "p",
  className = "",
  children,
}: {
  as?: "p" | "span" | "dt";
  className?: string;
  children: string;
}) => (
  <Tooltip text={children} onlyIfCut>
    <Tag className={`truncate ${className}`}>{children}</Tag>
  </Tooltip>
);
