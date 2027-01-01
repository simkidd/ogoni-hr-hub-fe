"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Initials } from "@/components/dashboard/parts";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { usePopover } from "@/hooks/use-popover";
import { InstallBanner, InstallButton } from "./install-button";
import { Logo } from "./logo";
import { isCurrent, MenuCount, SideMenu, type MenuItem } from "./sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

const menuRow =
  "flex min-h-11 w-full items-center gap-3 rounded px-3 text-[15px] font-medium hover:bg-sage";

/** Member dashboards: a white side menu on computers, and a top and bottom bar on phones. */
export function MemberShell({
  items,
  caption,
  installText,
  children,
}: {
  /** The dashboard itself comes first. */
  items: MenuItem[];
  /** Under the name in the menu. */
  caption: string;
  /** Why to install the app, in a few words. */
  installText: string;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const { data: user } = useCurrentUser();
  const name = user?.fullName ?? "";

  return (
    <TooltipProvider>
      <div className="dashboard lg:grid lg:grid-cols-[auto_minmax(0,1fr)]">
        <SideMenu
          tone="light"
          groups={[{ items }]}
          name={name}
          caption={caption}
        />

        <header className="sticky top-0 z-20 flex min-h-15 items-center justify-between border-b border-rule bg-white px-4 lg:hidden">
          <Logo />
          <AccountMenu name={name} caption={caption} />
        </header>

        {/* On phones the space at the bottom is for the bar, and for the install banner when it shows. */}
        <main className="page w-full content-start max-lg:!pb-28 max-lg:has-[~aside]:!pb-52">
          {children}
        </main>

        {path === items[0].href && (
          <InstallBanner
            text={installText}
            className="bottom-[calc(4.75rem+env(safe-area-inset-bottom))]"
          />
        )}
        {/* The key closes the menu when another page opens. */}
        <PhoneBar key={path} path={path} items={items} />
      </div>
    </TooltipProvider>
  );
}

/** Phones only: the main pages, and "More" for the rest. */
function PhoneBar({ path, items }: { path: string; items: MenuItem[] }) {
  const more = usePopover();
  const main = items.filter((item) => item.phoneBar);
  const rest = items.filter((item) => !item.phoneBar);
  // The person's own page is last in the side menu, but matters most here.
  const listed = [...rest.slice(-1), ...rest.slice(0, -1)];
  const inMore = more.open || rest.some((item) => isCurrent(path, item));
  const tab =
    "relative grid min-h-16 content-center justify-items-center gap-1 text-xs font-medium text-muted -outline-offset-4 data-[on=true]:font-semibold data-[on=true]:text-forest data-[on=true]:shadow-[inset_0_3px_var(--color-gold)]";
  const count = "absolute top-1.5 left-1/2 ml-1 min-w-4.5 px-1 text-[11px]";

  return (
    <div ref={more.box} onBlur={more.onBlur} className="lg:hidden">
      {more.open && (
        // Takes the tap itself, so nothing under it opens by accident.
        <div
          aria-hidden
          onClick={more.close}
          className="fixed inset-0 z-20 touch-none bg-ink/45"
        />
      )}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-rule bg-white pb-[env(safe-area-inset-bottom)]">
        <nav aria-label="Main" className="grid auto-cols-fr grid-flow-col">
          {main.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={more.close}
              aria-current={isCurrent(path, item) ? "page" : undefined}
              data-on={!inMore && isCurrent(path, item)}
              className={tab}
            >
              <item.icon aria-hidden className="size-5" strokeWidth={1.75} />
              {item.label}
              <MenuCount count={item.count} className={count} />
            </Link>
          ))}
          <button
            ref={more.button}
            type="button"
            aria-expanded={more.open}
            aria-controls="more-menu"
            onClick={more.toggle}
            data-on={inMore}
            className={tab}
          >
            <Menu aria-hidden className="size-5" strokeWidth={1.75} />
            More
            <MenuCount
              count={rest.reduce((sum, item) => sum + (item.count ?? 0), 0)}
              className={count}
            />
          </button>
        </nav>
        {more.open && (
          <div
            id="more-menu"
            className="absolute inset-x-0 bottom-full max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-t-xl bg-white p-2"
          >
            <div className="flex items-center justify-between pl-3">
              <p className="font-display text-lg font-semibold">More</p>
              <button
                type="button"
                aria-label="Close"
                onClick={() => {
                  more.close();
                  more.button.current?.focus();
                }}
                className="grid size-11 place-items-center rounded text-muted hover:bg-sage hover:text-ink"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <nav aria-label="More" className="grid gap-0.5">
              {listed.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={more.close}
                  aria-current={isCurrent(path, item) ? "page" : undefined}
                  className={`${menuRow} aria-[current=page]:bg-sage aria-[current=page]:font-semibold aria-[current=page]:text-forest`}
                >
                  <item.icon
                    aria-hidden
                    className="size-5"
                    strokeWidth={1.75}
                  />
                  {item.label}
                  <MenuCount
                    count={item.count}
                    className="ml-auto min-w-6 px-1.5 py-0.5 text-xs"
                  />
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}

/** Phones only: who is signed in, under their initials. */
function AccountMenu({ name, caption }: { name: string; caption: string }) {
  const account = usePopover();
  return (
    <div ref={account.box} onBlur={account.onBlur}>
      <button
        ref={account.button}
        type="button"
        aria-label="Your account"
        aria-expanded={account.open}
        aria-controls="account-menu"
        onClick={account.toggle}
        className="block rounded-full"
      >
        <Initials name={name} />
      </button>
      {account.open && (
        <div
          id="account-menu"
          className="absolute top-full right-0 w-60 border border-rule bg-white p-3"
        >
          <div className="mb-2 border-b border-line px-3 pb-3 text-sm">
            <p className="truncate font-semibold">{name}</p>
            <p className="truncate text-muted">{caption}</p>
          </div>
          <InstallButton icon className={menuRow} />
          <SignOutButton look="row" className={menuRow} />
        </div>
      )}
    </div>
  );
}
