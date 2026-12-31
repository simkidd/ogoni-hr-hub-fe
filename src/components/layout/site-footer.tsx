import Link from "next/link";
import { container } from "@/components/site/section";
import { InstallButton } from "./install-button";
import { Logo } from "./logo";

const columns = {
  Platform: [["Find Talent", "/talent"], ["Businesses", "/businesses"], ["Jobs & Opportunities", "/jobs"], ["Grants & Funding", "/funding"]],
  About: [["About Us", "/about"], ["Registration Centres", "/centres"], ["Contact", "/contact"]],
  Account: [["Sign In", "/login"], ["Register Now", "/register"]],
};

export function SiteFooter() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className={`${container} grid gap-10 py-14 lg:grid-cols-[1.37fr_2fr]`}>
        <div>
          <Logo onDark />
          <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-white/75">Connecting people, skills, businesses and opportunities across Khana, Gokana, Tai and Eleme.</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {Object.entries(columns).map(([title, links]) => (
            <div key={title}>
              <h2 className="mb-2 font-display font-semibold">{title}</h2>
              <ul>{links.map(([label, href]) => <li key={href}><Link href={href} className="inline-block py-1.5 text-[15px] text-white/85 underline-offset-4 hover:text-white hover:underline">{label}</Link></li>)}</ul>
              {title === "Account" && (
                <InstallButton
                  icon
                  className="inline-flex items-center gap-2 py-1.5 text-[15px] text-white/85 underline-offset-4 hover:text-white hover:underline"
                />
              )}
            </div>
          ))}
        </nav>
      </div>
      <div className={container}><p className="border-t border-white/15 py-6 text-sm text-white/75">© 2026 OGONI HR HUB</p></div>
    </footer>
  );
}
