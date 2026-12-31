import { SignOutButton } from "@/components/auth/sign-out-button";
import { Logo } from "./logo";

/** Top bar for signed-in screens. `label` says which area this is; `children` go beside the sign-out button. */
export function Header({
  label,
  children,
}: {
  label?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="border-b border-rule bg-white">
      <div className="mx-auto flex min-h-16 max-w-[1280px] items-center justify-between gap-4 px-3.5 min-[801px]:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Logo />
          {label && (
            <span className="hidden border-l border-rule pl-3 text-sm text-muted sm:inline">
              {label}
            </span>
          )}
        </div>
        <div className="flex items-center gap-5 text-sm">
          {children}
          <SignOutButton />
        </div>
      </div>
    </header>
  );
}
