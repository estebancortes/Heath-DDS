"use client";

import { useLayoutEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type ScrollParallaxProps = {
  /** How far the element moves (in pixels). Positive = moves down as you scroll. Default 40. */
  distance?: number;
  /** Speed of the scrub (0 = instant, 1 = slow). Default 0.6. */
  scrub?: number | boolean;
  className?: string;
  children: React.ReactNode;
};

/**
 * Adds a subtle vertical parallax effect to its children,
 * driven by scroll position via GSAP ScrollTrigger.
 */
export function ScrollParallax({
  distance = 40,
  scrub = 0.6,
  className,
  children,
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (prefersReducedMotion) return;

    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const el = ref.current;
      if (!el) return;

      const { gsap } = await getGsap();
      if (cancelled) return;

      const ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { y: -distance / 2 },
          {
            y: distance / 2,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub,
            },
          },
        );
      }, el);

      cleanup = () => ctx.revert();
    };

    void init();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [distance, scrub, prefersReducedMotion]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
