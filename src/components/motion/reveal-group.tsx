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
  stagger = 0.12,
  y = 24,
}: RevealGroupProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const { gsap } = getGsap();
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
          duration: 0.95,
          ease: "power3.out",
          stagger,
          scrollTrigger: {
            trigger: root,
            start: "top 84%",
            once: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, [prefersReducedMotion, stagger, y]);

  return <div ref={ref} className={cn(className)}>{children}</div>;
}
