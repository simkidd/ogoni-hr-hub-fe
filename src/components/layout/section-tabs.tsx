"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "./navigation";

export function SectionTabs({ area }: { area: string }) {
  const path = usePathname();
  return (
    <nav aria-label="Section" className="border-b border-rule bg-white">
      <div className="mx-auto flex max-w-[1280px] gap-6 overflow-x-auto px-3.5 text-[15px] whitespace-nowrap min-[801px]:px-6">
        {navigation[area]?.map(([label, href]) => href
          ? <Link key={label} href={href} aria-current={path === href ? "page" : undefined} className={`border-b-[3px] py-3 -outline-offset-2 hover:text-forest ${path === href ? "border-gold font-semibold text-forest" : "border-transparent"}`}>{label}</Link>
          : <span key={label} className="py-3 text-muted">{label} (planned)</span>)}
      </div>
    </nav>
  );
}
