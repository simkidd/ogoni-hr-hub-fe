"use client";
import { EllipsisVertical } from "lucide-react";
import Link from "next/link";
import { useId, useRef, type ToggleEvent } from "react";
import { Tooltip } from "@/components/ui/tooltip";

export interface RowAction {
  label: string;
  /** Opens a page. Use `onClick` for anything else. */
  href?: string;
  onClick?: () => void;
  danger?: boolean;
}

/** A button with three dots that lists what can be done with one row of a table. */
export function RowMenu({
  name,
  actions,
}: {
  /** The record, for screen readers. */
  name: string;
  actions: RowAction[];
}) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const close = () => {
    if (menu.current?.matches(":popover-open")) menu.current.hidePopover();
  };

  // The list floats over the page, so the table does not cut it off.
  const place = (e: ToggleEvent) => {
    if (e.newState !== "open") return;
    const at = button.current!.getBoundingClientRect();
    const height = actions.length * 44 + 10;
    const fits = at.bottom + height + 8 <= window.innerHeight;
    menu.current!.style.top = `${fits ? at.bottom + 4 : at.top - height - 4}px`;
    menu.current!.style.right = `${document.documentElement.clientWidth - at.right}px`;
    window.addEventListener("scroll", close, { once: true, capture: true });
  };

  return (
    <>
      <Tooltip text="Actions">
        <button
          ref={button}
          type="button"
          popoverTarget={id}
          aria-label={`Actions for ${name}`}
          className="grid size-10 place-items-center rounded text-muted hover:bg-mist hover:text-ink"
        >
          <EllipsisVertical aria-hidden className="size-5" strokeWidth={1.75} />
        </button>
      </Tooltip>
      <div
        ref={menu}
        id={id}
        popover="auto"
        onBeforeToggle={place}
        className="fixed inset-auto m-0 w-56 rounded border border-rule bg-white p-1 text-left text-ink shadow-[0_8px_24px_rgb(32_42_37/0.16)]"
      >
        {actions.map(({ label, href, onClick, danger }) => {
          const look = `flex min-h-11 w-full items-center rounded-sm px-3 text-left text-[15px] font-medium -outline-offset-3 hover:bg-sage ${danger ? "text-red-800" : ""}`;
          return href ? (
            <Link key={label} href={href} onClick={close} className={look}>
              {label}
            </Link>
          ) : (
            <button
              key={label}
              type="button"
              className={look}
              onClick={() => {
                close();
                onClick?.();
              }}
            >
              {label}
            </button>
          );
        })}
      </div>
    </>
  );
}
