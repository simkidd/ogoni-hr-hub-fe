import Link from "next/link";
import { Logo } from "./logo";

/** Login and registration: the form, and nothing that leads people away from it. */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1.2fr]">
      <aside className="on-dark hidden bg-forest text-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col">
        <div className="flex flex-1 flex-col justify-between p-12 xl:p-16">
          <Logo className="text-white" />
          <div>
            <p className="font-display text-4xl leading-[1.15] font-bold tracking-[-0.03em] xl:text-5xl">Your Skills.<br />Your Business.<br />Your Opportunity.<br />Your Future.</p>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">Connecting people, skills, businesses and opportunities across Khana, Gokana, Tai and Eleme.</p>
          </div>
          <p className="text-sm text-white/75">No internet at home? <Link href="/centres" className="underline underline-offset-4">Register at a centre</Link></p>
        </div>
        <div className="stripes h-3.5" />
      </aside>
      <div className="flex flex-col bg-white">
        <div className="flex min-h-20 items-center justify-between px-5 sm:px-8 lg:justify-end lg:px-12">
          <span className="lg:hidden"><Logo /></span>
          <Link href="/" className="text-sm font-semibold text-forest underline underline-offset-4">Back to site</Link>
        </div>
        <main className="grid flex-1 items-start px-5 pt-8 lg:items-center lg:pt-4 pb-16 sm:px-8 lg:px-12">{children}</main>
      </div>
    </div>
  );
}
