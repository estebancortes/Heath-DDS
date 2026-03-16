"use client";

import { useLayoutEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type RevealGroupProps = {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
};

export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  y = 18,
}: RevealGroupProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const root = ref.current;
      if (!root) return;

      const { gsap } = await getGsap();
      if (cancelled) return;

      const items = Array.from(root.children);

      if (prefersReducedMotion || items.length === 0) {
        gsap.set(items, { autoAlpha: 1, y: 0 });
        return;
      }

      const ctx = gsap.context(() => {
        gsap.fromTo(
          items,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            stagger,
            scrollTrigger: {
              trigger: root,
              start: "top 88%",
              once: true,
            },
          },
        );
      }, root);

      cleanup = () => ctx.revert();
    };

    void init();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [prefersReducedMotion, stagger, y]);

  return <div ref={ref} className={cn(className)}>{children}</div>;
}
