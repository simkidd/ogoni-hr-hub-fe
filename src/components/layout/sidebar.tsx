"use client";
import { ChevronLeft, ChevronRight, Menu, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Initials } from "@/components/dashboard/parts";
import { Drawer } from "@/components/ui/drawer";
import { useUiStore } from "@/stores/ui.store";
import { InstallButton } from "./install-button";
import { Logo } from "./logo";
import { CutText, Tooltip } from "@/components/ui/tooltip";

export interface MenuItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Things waiting there. Zero shows nothing. */
  count?: number;
  /** Only this page counts as current, not the pages under it. */
  exact?: boolean;
  /** For members: shown in the bar at the bottom of a phone. */
  phoneBar?: boolean;
}
export interface MenuGroup {
  label?: string;
  items: MenuItem[];
}
interface Props {
  groups: MenuGroup[];
  name: string;
  caption: string;
}

/** Staff have the dark menu, members the light one. */
const tones = {
  dark: {
    menu: "on-dark bg-ink text-white",
    line: "border-white/12",
    quiet: "text-white/70",
    item: "text-white/85 hover:bg-white/10",
    current: "bg-forest",
  },
  light: {
    menu: "border-r border-rule bg-white text-ink",
    line: "border-line",
    quiet: "text-muted",
    item: "hover:bg-sage",
    current: "bg-sage text-forest",
  },
};
type Tone = keyof typeof tones;

export const isCurrent = (path: string, item: MenuItem) =>
  path === item.href || (!item.exact && path.startsWith(`${item.href}/`));

export const MenuCount = ({
  count = 0,
  className,
}: Pick<MenuItem, "count"> & { className: string }) =>
  count > 0 && (
    <span
      className={`rounded-full bg-gold text-center font-semibold text-ink ${className}`}
    >
      {count > 99 ? "99+" : count}
      <span className="sr-only"> waiting</span>
    </span>
  );

/** The staff menu. Phones get a white bar with a button that opens it. */
export function Sidebar(props: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const page = props.groups
    .flatMap((group) => group.items)
    .find((item) => isCurrent(path, item));
  return (
    <>
      <SideMenu {...props} tone="dark" />
      <div className="sticky top-0 z-20 flex h-15 items-center gap-2 border-b border-rule bg-white px-2 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Menu"
          className="grid size-11 place-items-center rounded hover:bg-sage"
        >
          <Menu aria-hidden className="size-5" strokeWidth={1.75} />
        </button>
        <span className="text-[15px] font-semibold">{page?.label}</span>
      </div>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        label="Menu"
        side="left"
        className={tones.dark.menu}
      >
        <MenuContent {...props} tone="dark" onOpen={() => setOpen(false)} />
      </Drawer>
    </>
  );
}

/** The menu beside the page on computers. It can be narrowed. */
export function SideMenu({ tone, ...props }: Props & { tone: Tone }) {
  const narrow = useUiStore((s) => s.sidebarNarrow);
  const toggle = useUiStore((s) => s.toggleSidebar);
  const Icon = narrow ? ChevronRight : ChevronLeft;
  const label = narrow ? "Widen menu" : "Narrow menu";
  return (
    <div
      className={`sticky top-0 z-10 hidden h-dvh flex-col lg:flex ${tones[tone].menu} ${narrow ? "w-18" : "w-60"}`}
    >
      {/* Sits on the edge of the menu, so the logo always has its place. */}
      <Tooltip text={label} side="right">
        <button
          type="button"
          onClick={toggle}
          aria-label={label}
          className="absolute top-12.5 -right-3.5 z-10 grid size-7 place-items-center rounded-full border border-rule bg-white text-ink hover:border-forest hover:text-forest focus-visible:!outline-forest"
        >
          <Icon aria-hidden className="size-4" strokeWidth={2} />
        </button>
      </Tooltip>
      <MenuContent {...props} tone={tone} narrow={narrow} />
    </div>
  );
}

function MenuContent({
  groups,
  name,
  caption,
  tone,
  narrow = false,
  onOpen,
}: Props & { tone: Tone; narrow?: boolean; onOpen?: () => void }) {
  const path = usePathname();
  const look = tones[tone];
  return (
    <>
      <div
        className={`flex h-16 shrink-0 items-center border-b px-4 ${look.line}`}
      >
        <Logo onDark={tone === "dark"} symbolOnly={narrow} />
      </div>
      <nav
        aria-label="Section"
        className="no-scrollbar flex-1 overflow-y-auto px-3 py-3"
      >
        {groups.map((group, i) => (
          <div key={group.label ?? i}>
            {group.label &&
              (narrow ? (
                <hr className={`mx-2 my-2 ${look.line}`} />
              ) : (
                <p
                  className={`mt-2.5 mb-1 px-3 text-xs font-semibold ${look.quiet}`}
                >
                  {group.label}
                </p>
              ))}
            {group.items.map((item) => {
              const { label, href, icon: Icon } = item;
              const current = isCurrent(path, item);
              return (
                <Tooltip
                  key={href}
                  text={narrow ? label : undefined}
                  side="right"
                >
                  <Link
                    href={href}
                    onClick={onOpen}
                    aria-current={current ? "page" : undefined}
                    className={`relative flex h-10 items-center gap-3 rounded text-sm -outline-offset-2 max-lg:h-11 ${narrow ? "justify-center" : "px-3"} ${current ? `font-semibold ${look.current}` : `font-medium ${look.item}`}`}
                  >
                    <Icon
                      aria-hidden
                      className="size-5 shrink-0"
                      strokeWidth={1.75}
                    />
                    <span className={narrow ? "sr-only" : ""}>{label}</span>
                    <MenuCount
                      count={item.count}
                      className={
                        narrow
                          ? "absolute top-0.5 right-0.5 min-w-4.5 px-1 text-[11px]"
                          : "ml-auto min-w-6 px-1.5 py-0.5 text-xs"
                      }
                    />
                  </Link>
                </Tooltip>
              );
            })}
          </div>
        ))}
      </nav>
      <InstallButton
        icon
        narrow={narrow}
        className={`mx-3 mb-3 flex h-10 shrink-0 items-center gap-3 rounded text-sm font-medium -outline-offset-2 max-lg:h-11 ${narrow ? "justify-center" : "px-3"} ${look.item}`}
      />
      <div
        className={`flex shrink-0 items-center gap-3 border-t py-3 ${look.line} ${narrow ? "flex-col px-2" : "px-4"}`}
      >
        <Tooltip text={narrow ? name : undefined} side="right">
          <span>
            <Initials name={name} />
          </span>
        </Tooltip>
        {!narrow && (
          <div className="min-w-0 flex-1 text-sm leading-snug">
            <CutText className="font-semibold">{name}</CutText>
            <CutText className={look.quiet}>{caption}</CutText>
          </div>
        )}
        <SignOutButton look="icon" tipSide={narrow ? "right" : "top"} />
      </div>
    </>
  );
}
