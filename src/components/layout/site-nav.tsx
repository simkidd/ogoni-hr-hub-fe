"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { LinkSpinner } from "@/components/ui/spinner";

const links = [["Home", "/"], ["About Us", "/about"], ["Find Talent", "/talent"], ["Businesses", "/businesses"], ["Jobs & Opportunities", "/jobs"], ["Grants & Funding", "/funding"], ["Contact", "/contact"]] as const;

export function SiteNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  const items = links.map(([label, href]) => {
    const active = href === "/" ? path === "/" : path.startsWith(href);
    return <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={`py-2 hover:text-forest hover:underline ${active ? "font-semibold text-forest" : ""}`}>{label}<LinkSpinner /></Link>;
  });

  return (
    <>
      <nav aria-label="Main" className="hidden gap-[18px] text-sm xl:flex">{items}</nav>
      <div className="hidden items-center gap-3 xl:flex">
        <Link href="/login" className="text-forest underline underline-offset-2">Sign In<LinkSpinner /></Link>
        <ButtonLink href="/register">Register Now</ButtonLink>
      </div>
      <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="min-h-12 rounded border border-forest px-6 text-[15px] font-semibold text-forest xl:hidden">{open ? "Close" : "Menu"}</button>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="absolute inset-x-0 top-full z-20 grid gap-1 border-y border-rule bg-white px-5 py-4 shadow-lg sm:px-8 xl:hidden">
          {items}
          <div className="mt-3 grid grid-cols-2 gap-3">
            <ButtonLink href="/login" variant="outline">Sign In</ButtonLink>
            <ButtonLink href="/register">Register Now</ButtonLink>
          </div>
        </nav>
      )}
    </>
  );
}
