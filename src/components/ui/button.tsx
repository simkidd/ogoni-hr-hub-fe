import Link from "next/link";
import type { ComponentProps } from "react";
import { LoaderCircle } from "lucide-react";

const variants = {
  primary: "bg-gold text-ink hover:bg-[#c99a37]",
  forest: "bg-forest text-white hover:bg-[#0f4a2e]",
  outline: "border border-forest bg-white text-forest hover:bg-sage",
  onDark: "border border-white text-white hover:bg-white/10",
};
type Variant = { variant?: keyof typeof variants };

const classes = (variant: keyof typeof variants, className: string) =>
  `inline-flex min-h-12 items-center justify-center rounded px-6 py-2 text-center text-[15px] font-semibold transition-colors ${variants[variant]} ${className}`;

/** `pending` shows a spinner and stops a second click. */
export function Button({ variant = "primary", className = "", pending = false, disabled, children, ...props }: ComponentProps<"button"> & Variant & { pending?: boolean }) {
  return (
    <button className={classes(variant, className)} disabled={disabled || pending} aria-busy={pending || undefined} {...props}>
      {pending && <LoaderCircle aria-hidden className="mr-2 size-4 animate-spin motion-reduce:animate-none" />}
      {children}
    </button>
  );
}

export function ButtonLink({ variant = "primary", className = "", children, ...props }: ComponentProps<typeof Link> & Variant) {
  return <Link className={classes(variant, className)} {...props}>{children}</Link>;
}
