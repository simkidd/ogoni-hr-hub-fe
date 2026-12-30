"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "@/lib/roles";
import { useUiStore } from "@/stores/ui.store";
import { Logo } from "./logo";
import { staffNavigation } from "./navigation";

/** Full-height menu for staff. On small screens it opens from the Menu button. */
export function Sidebar({ roles }: { roles: Role[] }) {
  const path = usePathname();
  const open = useUiStore((s) => s.sidebarOpen);
  const toggle = useUiStore((s) => s.toggleSidebar);
  return (
    <div className="on-dark bg-ink text-white lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto">
      <div className="flex min-h-16 items-center justify-between px-4 lg:px-6">
        <Logo className="text-white" />
        <button type="button" onClick={toggle} aria-expanded={open} aria-controls="section-menu" className="min-h-11 rounded border border-white px-4 text-sm font-semibold lg:hidden">{open ? "Close" : "Menu"}</button>
      </div>
      <nav id="section-menu" aria-label="Section" className={`${open ? "grid" : "hidden"} gap-0.5 px-1 pb-6 text-sm lg:grid lg:px-3`}>
        {staffNavigation(roles).map(([label, href]) => href
          ? <Link key={label} href={href} onClick={() => open && toggle()} aria-current={path === href ? "page" : undefined} className={`rounded px-3 py-2.5 ${path === href ? "bg-forest font-semibold" : "text-white/85 hover:bg-white/10"}`}>{label}</Link>
          : <span key={label} className="px-3 py-2.5 text-white/60">{label} (planned)</span>)}
      </nav>
    </div>
  );
}
