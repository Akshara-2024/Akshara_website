"use client";
import { m } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "star" | "ghost" | "white";

const styles: Record<Variant, string> = {
  primary: "bg-royal text-white shadow-lift hover:bg-royal-700",
  secondary: "bg-white text-ink ring-2 ring-ink/10 shadow-soft hover:ring-royal/40",
  star: "bg-star text-ink shadow-star hover:bg-star-500",
  ghost: "text-ink hover:bg-ink/5",
  white: "bg-white text-royal-900 shadow-soft",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
};

const MLink = m.create(Link);

/** Pill button: scales up on hover, down on tap. Always ≥48px tall. */
export function Button({ href, children, variant = "primary", className, external, ariaLabel, onClick }: Props) {
  const cls = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-[1.05rem] font-semibold leading-none transition-colors",
    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
    styles[variant],
    className,
  );
  const motionProps = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
    transition: { type: "spring", stiffness: 400, damping: 17 } as const,
  };
  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <m.a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        onClick={onClick}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...motionProps}
      >
        {children}
      </m.a>
    );
  }
  return (
    <MLink href={href} className={cls} aria-label={ariaLabel} onClick={onClick} {...motionProps}>
      {children}
    </MLink>
  );
}
