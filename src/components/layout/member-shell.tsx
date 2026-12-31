"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Initials } from "@/components/dashboard/parts";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { Logo } from "./logo";
import { isCurrent, MenuCount, SideMenu, type MenuItem } from "./sidebar";

/** Member dashboards: a white side menu on computers, and a top and bottom bar on phones. */
export function MemberShell({
  items,
  caption,
  children,
}: {
  items: MenuItem[];
  /** Under the name in the menu. */
  caption: string;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const { data: user } = useCurrentUser();
  const name = user?.fullName ?? "";

  return (
    <div className="dashboard lg:grid lg:grid-cols-[auto_minmax(0,1fr)]">
      <SideMenu
        tone="light"
        groups={[{ items }]}
        name={name}
        caption={caption}
      />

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
            <div className="px-3 pb-2 text-sm">
              <p className="truncate font-semibold">{name}</p>
              <p className="truncate text-muted">{caption}</p>
            </div>
            <nav aria-label="More" className="grid gap-0.5">
              {items
                .filter((item) => !item.phoneBar)
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isCurrent(path, item) ? "page" : undefined}
                    className="flex min-h-11 items-center gap-3 rounded px-3 text-[15px] font-medium hover:bg-sage aria-[current=page]:bg-sage aria-[current=page]:font-semibold aria-[current=page]:text-forest"
                  >
                    <item.icon
                      aria-hidden
                      className="size-5"
                      strokeWidth={1.75}
                    />
                    {item.label}
                  </Link>
                ))}
            </nav>
            <div className="mt-2 border-t border-line px-3 pt-3 pb-1">
              <SignOutButton />
            </div>
          </div>
        </details>
      </header>

      {/* On phones the space at the bottom is for the bar. */}
      <main className="page w-full content-start max-lg:!pb-28">
        {children}
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-20 grid auto-cols-fr grid-flow-col border-t border-rule bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {items
          .filter((item) => item.phoneBar)
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(path, item) ? "page" : undefined}
              className="relative grid min-h-16 content-center justify-items-center gap-1 text-xs font-medium text-muted -outline-offset-4 aria-[current=page]:font-semibold aria-[current=page]:text-forest aria-[current=page]:shadow-[inset_0_3px_var(--color-gold)]"
            >
              <item.icon aria-hidden className="size-5" strokeWidth={1.75} />
              {item.label}
              <MenuCount
                count={item.count}
                className="absolute top-1.5 left-1/2 ml-1 min-w-4.5 px-1 text-[11px]"
              />
            </Link>
          ))}
      </nav>
    </div>
  );
}
