import Link from "next/link";
import type { ComponentProps } from "react";
import { LoaderCircle, type LucideIcon } from "lucide-react";

const variants = {
  primary: "bg-gold text-ink hover:bg-[#c99a37]",
  forest: "bg-forest text-white hover:bg-[#0f4a2e]",
  outline: "border border-forest bg-white text-forest hover:bg-sage",
  danger: "bg-red-800 text-white hover:bg-red-900",
  onDark: "border border-white text-white hover:bg-white/10",
};
type Look = { variant?: keyof typeof variants };

const classes = ({ variant = "primary" }: Look, className: string) =>
  `inline-flex min-h-12 items-center justify-center rounded px-6 py-2 text-center text-[15px] font-semibold transition-colors dash:min-h-10 dash:px-4 dash:text-sm ${variants[variant]} ${className}`;

/** `pending` shows a spinner in place of the icon and stops a second click. */
export function Button({
  variant,
  className = "",
  pending = false,
  icon: Icon,
  disabled,
  children,
  ...props
}: ComponentProps<"button"> & Look & { pending?: boolean; icon?: LucideIcon }) {
  return (
    <button
      className={classes({ variant }, className)}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      {...props}
    >
      {pending ? (
        <LoaderCircle
          aria-hidden
          className="mr-2 size-4 animate-spin motion-reduce:animate-none"
        />
      ) : (
        Icon && <Icon aria-hidden className="mr-2 size-4 shrink-0" />
      )}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant,
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & Look) {
  return (
    <Link className={classes({ variant }, className)} {...props}>
      {children}
    </Link>
  );
}
