import { Logo } from "./logo";

/** Staff login: deliberately plain, with no links to registration or the public login. */
export function StaffAuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-ink">
      <main className="grid flex-1 content-start justify-items-center gap-6 px-5 py-12 sm:content-center">
        <div className="on-dark flex items-center gap-3 text-white">
          <Logo className="text-white" />
          <span className="border-l border-white/30 pl-3 text-sm text-white/75">Staff</span>
        </div>
        <div className="w-full max-w-md rounded bg-white p-6 sm:p-8">{children}</div>
        <p className="text-sm text-white/75">For authorised staff only.</p>
      </main>
      <div className="stripes h-3.5" />
    </div>
  );
}
