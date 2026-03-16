"use client";

import { useLayoutEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  start?: string;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  duration = 0.78,
  start = "top 88%",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const element = ref.current;
      if (!element) return;

      const { gsap } = await getGsap();
      if (cancelled) return;

      if (prefersReducedMotion) {
        gsap.set(element, { autoAlpha: 1, y: 0 });
        return;
      }

      const ctx = gsap.context(() => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start,
              once: true,
            },
          },
        );
      }, element);

      cleanup = () => ctx.revert();
    };

    void init();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [delay, duration, prefersReducedMotion, start, y]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
