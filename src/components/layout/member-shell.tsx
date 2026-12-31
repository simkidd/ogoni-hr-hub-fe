"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Initials } from "@/components/dashboard/parts";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { Logo } from "./logo";
import { memberMenus, type MemberKind, type MenuItem } from "./member-menu";

const ON_PHONE_BAR = 5;

/** Member dashboards: a side menu on computers, and a top and bottom bar on phones. */
export function MemberShell({
  kind,
  children,
}: {
  kind: MemberKind;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const { data: user } = useCurrentUser();
  const name = user?.fullName ?? "";
  const menu: MenuItem[] = memberMenus[kind];
  const current = (href: string) => (path === href ? "page" : undefined);

  const sideLink = ({ label, href, icon: Icon }: MenuItem) => (
    <Link
      key={href}
      href={href}
      aria-current={current(href)}
      className="flex min-h-11 items-center gap-3 rounded px-3 text-[15px] font-medium hover:bg-sage aria-[current=page]:bg-sage aria-[current=page]:font-semibold aria-[current=page]:text-forest"
    >
      <Icon aria-hidden className="size-5" strokeWidth={1.75} />
      {label}
    </Link>
  );

  return (
    <div className="dashboard lg:grid lg:grid-cols-[232px_minmax(0,1fr)]">
      <div className="no-scrollbar sticky top-0 hidden h-dvh flex-col overflow-y-auto border-r border-rule bg-white px-3 py-3 lg:flex">
        <div className="mb-4 px-2">
          <Logo />
        </div>
        <nav aria-label="Section" className="grid gap-0.5">
          {menu.map(sideLink)}
        </nav>
        <div className="mt-auto flex items-center gap-3 px-1.5 pt-6 pb-2">
          <Initials name={name} />
          <div className="min-w-0 text-sm">
            <p className="truncate font-semibold">{name}</p>
            <SignOutButton />
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-20 flex min-h-15 items-center justify-between border-b border-rule bg-white px-4 lg:hidden">
        <Logo />
        {/* The key closes the menu after a tap opens a page. */}
        <details key={path} className="group">
          <summary
            aria-label="More"
            className="cursor-pointer list-none rounded-full focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-forest [&::-webkit-details-marker]:hidden"
          >
            <Initials name={name} />
          </summary>
          <div className="absolute top-full right-0 w-60 border border-rule bg-white p-3">
            <p className="truncate px-3 pb-2 text-sm font-semibold">{name}</p>
            <nav aria-label="More" className="grid gap-0.5">
              {menu.slice(ON_PHONE_BAR).map(sideLink)}
            </nav>
            <div className="mt-2 border-t border-line px-3 pt-3 pb-1">
              <SignOutButton />
            </div>
          </div>
        </details>
      </header>

      <main className="mx-auto grid w-full max-w-[1160px] grid-cols-[minmax(0,1fr)] content-start gap-7 px-4 pt-6 pb-28 sm:px-7 lg:pt-8 lg:pb-12">
        {children}
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-20 grid auto-cols-fr grid-flow-col border-t border-rule bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {menu.slice(0, ON_PHONE_BAR).map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={current(href)}
            className="grid min-h-16 content-center justify-items-center gap-1 text-xs font-medium text-muted -outline-offset-4 aria-[current=page]:font-semibold aria-[current=page]:text-forest"
          >
            <Icon aria-hidden className="size-5" strokeWidth={1.75} />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
