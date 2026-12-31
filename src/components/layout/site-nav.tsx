"use client";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { ButtonLink } from "@/components/ui/button";
import { InstallButton } from "./install-button";

type NavLink = readonly [label: string, href: string];
const mainLinks: NavLink[] = [
  ["Find Talent", "/talent"],
  ["Businesses", "/businesses"],
  ["Jobs", "/jobs"],
  ["Funding", "/funding"],
];
const aboutLinks: NavLink[] = [
  ["About us", "/about"],
  ["Registration centres", "/centres"],
  ["Contact", "/contact"],
];

const tab = "flex items-center border-y-[3px] border-transparent";
const activeTab = "border-b-gold font-semibold text-forest";

export function SiteNav() {
  const path = usePathname();
  const [open, setOpen] = useState<"menu" | "about" | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const close = () => setOpen(null);
  const toggle = (name: "menu" | "about") =>
    setOpen(open === name ? null : name);

  // Tabbing past the last link closes the menu.
  const closeOnLeave = (e: FocusEvent<HTMLElement>) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
  };

  useEffect(close, [path]);
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      ref.current
        ?.querySelector<HTMLElement>('button[aria-expanded="true"]')
        ?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    path === href || path.startsWith(`${href}/`);
  const links = (
    items: NavLink[],
    className: string,
    active: string,
    inactive: string,
  ) =>
    items.map(([label, href]) => (
      <Link
        key={href}
        href={href}
        onClick={close}
        aria-current={path === href ? "page" : undefined}
        className={`${className} ${isActive(href) ? active : inactive}`}
      >
        {label}
      </Link>
    ));

  return (
    <div ref={ref} className="contents" onBlur={closeOnLeave}>
      <nav
        aria-label="Main"
        className="hidden gap-6 self-stretch font-medium lg:flex xl:gap-9"
      >
        {links(mainLinks, tab, activeTab, "hover:text-forest")}
        <div className="relative flex" onBlur={closeOnLeave}>
          <button
            type="button"
            aria-expanded={open === "about"}
            aria-controls="about-menu"
            onClick={() => toggle("about")}
            className={`${tab} gap-1.5 ${aboutLinks.some(([, href]) => isActive(href)) ? activeTab : "hover:text-forest"}`}
          >
            About
            <ChevronDown
              aria-hidden
              className={`size-4 transition-transform motion-reduce:transition-none ${open === "about" ? "rotate-180" : ""}`}
            />
          </button>
          {open === "about" && (
            <div
              id="about-menu"
              className="absolute top-full -left-5 grid w-60 border border-rule bg-white py-2 font-normal shadow-lg"
            >
              {links(
                aboutLinks,
                "px-5 py-3 -outline-offset-2 hover:bg-sage",
                "font-semibold text-forest",
                "",
              )}
            </div>
          )}
        </div>
      </nav>
      <div className="hidden items-center gap-5 lg:flex">
        <Link
          href="/login"
          className="font-semibold text-forest underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
        <ButtonLink href="/register">Register</ButtonLink>
      </div>

      <button
        type="button"
        aria-label={open === "menu" ? "Close menu" : "Menu"}
        aria-expanded={open === "menu"}
        aria-controls="mobile-menu"
        onClick={() => toggle("menu")}
        className="-mr-2.5 grid size-11 place-items-center rounded text-forest lg:hidden"
      >
        {open === "menu" ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      {open === "menu" && (
        // Fills the screen below the header. dvh follows the phone's address bar as it hides and shows.
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full flex h-[calc(100dvh-5rem)] flex-col overflow-y-auto overscroll-contain border-t border-rule bg-white px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8 lg:hidden"
        >
          <div className="grid justify-items-start">
            {links(
              mainLinks,
              "py-2.5 font-display text-[27px] font-semibold tracking-[-0.02em]",
              "text-forest underline decoration-gold decoration-[3px] underline-offset-8",
              "",
            )}
          </div>
          <div className="mt-4 mb-6 grid justify-items-start border-t border-rule pt-3">
            {links(
              aboutLinks,
              "py-2.5",
              "font-semibold text-forest",
              "text-muted",
            )}
          </div>
          <div className="mt-auto grid gap-3">
            <InstallButton
              icon
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded border border-rule bg-sage/50 px-4 text-sm font-semibold text-forest hover:bg-sage"
            />
            <div className="grid grid-cols-2 gap-3">
              <ButtonLink href="/login" variant="outline">
                Sign in
              </ButtonLink>
              <ButtonLink href="/register">Register</ButtonLink>
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
