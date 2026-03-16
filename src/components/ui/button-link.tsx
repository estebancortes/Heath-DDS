import Link from "next/link";
import type { MouseEventHandler } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  children: React.ReactNode;
};

const variants = {
  primary:
    "border border-transparent bg-ivory text-ink shadow-[0_18px_52px_rgba(244,239,231,0.16)] hover:-translate-y-0.5 hover:bg-white",
  secondary:
    "border border-line bg-transparent text-inherit hover:-translate-y-0.5 hover:border-bronze/60 hover:bg-white/10",
  ghost: "bg-transparent text-inherit hover:bg-white/10",
  dark: "border border-transparent bg-ink text-ivory shadow-panel hover:-translate-y-0.5 hover:bg-ember",
};

export function ButtonLink({
  href,
  variant = "primary",
  className,
  onClick,
  children,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-3 rounded-full px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition-all duration-300",
        variants[variant],
        className,
      )}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-current/15 text-base leading-none transition-transform duration-300 group-hover:translate-x-0.5"
      >
        ↗
      </span>
    </Link>
  );
}
