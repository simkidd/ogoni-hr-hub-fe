import Link from "next/link";

export const Logo = ({ className = "text-forest" }: { className?: string }) => (
  <Link href="/" className={`font-display text-lg font-bold tracking-[-0.03em] whitespace-nowrap ${className}`}>OGONI HR HUB</Link>
);
