import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  tone?: "light" | "dark" | "sand";
  fadeIn?: boolean;
  fadeOut?: boolean;
  className?: string;
  children: React.ReactNode;
};

const toneClasses = {
  light: "bg-transparent text-ink",
  dark: "bg-ink text-ivory",
  sand: "bg-transparent text-ink",
};

export const SectionShell = forwardRef<HTMLElement, SectionShellProps>(function SectionShell(
  { id, tone = "light", fadeIn = false, fadeOut = false, className, children },
  ref,
) {
  // Only dark sections get gradient bleeds (light sections are transparent over body bg)
  const fadeInClass = fadeIn && tone === "dark" ? "fade-in-dark" : "";
  const fadeOutClass = fadeOut && tone === "dark" ? "fade-out-dark" : "";

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        "relative overflow-hidden py-20 md:py-28",
        toneClasses[tone],
        fadeInClass,
        fadeOutClass,
        className,
      )}
    >
      {children}
    </section>
  );
});
