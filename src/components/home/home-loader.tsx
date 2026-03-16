"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { getGsap } from "@/lib/gsap";

const SESSION_KEY = "hh-home-loader-played";

export function HomeLoader() {
  const [shouldRender, setShouldRender] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const monogramWrapRef = useRef<HTMLDivElement | null>(null);
  const monogramRef = useRef<HTMLSpanElement | null>(null);
  const barWrapRef = useRef<HTMLDivElement | null>(null);
  const barFillRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (window.sessionStorage.getItem(SESSION_KEY)) return;

    window.sessionStorage.setItem(SESSION_KEY, "true");
    setShouldRender(true);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!shouldRender) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [shouldRender]);

  useLayoutEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const root = rootRef.current;
      const monogramWrap = monogramWrapRef.current;
      const monogram = monogramRef.current;
      const barWrap = barWrapRef.current;
      const barFill = barFillRef.current;

      if (!shouldRender || !root || !monogramWrap || !monogram || !barWrap || !barFill) return;

      const { gsap } = await getGsap();
      if (cancelled) return;

      const ctx = gsap.context(() => {
        gsap.set(root, { autoAlpha: 1, yPercent: 0 });
        gsap.set(monogramWrap, { autoAlpha: 0, scale: 0.92 });
        gsap.set(monogram, { autoAlpha: 0, y: 16, letterSpacing: "0.34em" });
        gsap.set(barWrap, { autoAlpha: 0, y: 8 });
        gsap.set(barFill, { scaleX: 0, transformOrigin: "left center" });

        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            onComplete: () => {
              setShouldRender(false);
            },
          })
          .to(barWrap, { autoAlpha: 1, y: 0, duration: 0.18 })
          .to(barFill, { scaleX: 1, duration: 0.55, ease: "power2.inOut" })
          .to(barWrap, { autoAlpha: 0, y: -4, duration: 0.18, ease: "power2.out" }, "+=0.02")
          .to(monogramWrap, { autoAlpha: 1, scale: 1, duration: 0.28, ease: "power2.out" }, "+=0.04")
          .to(monogram, { autoAlpha: 1, y: 0, letterSpacing: "0.2em", duration: 0.34 }, "<")
          .to({}, { duration: 0.18 })
          .to(
            monogramWrap,
            {
              y: -10,
              autoAlpha: 0.9,
              duration: 0.18,
              ease: "power2.in",
            },
            "+=0.02",
          )
          .to(
            root,
            {
              yPercent: 100,
              duration: 0.8,
              ease: "power4.inOut",
            },
            "-=0.04",
          )
          .to(
            root,
            {
              autoAlpha: 0,
              duration: 0.08,
              ease: "none",
            },
            "-=0.14",
          );
      }, root);

      cleanup = () => ctx.revert();
    };

    void init();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [shouldRender]);

  if (!shouldRender) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#07090c] text-ivory will-change-transform"
    >
      <div className="flex flex-col items-center gap-6">
        <div
          ref={monogramWrapRef}
          className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]"
        >
          <div className="absolute inset-2 rounded-full border border-bronze/40" />
          <span ref={monogramRef} className="font-display text-[1.9rem] tracking-[0.2em] text-white">
            HH
          </span>
        </div>

        <div ref={barWrapRef} className="h-px w-40 overflow-hidden bg-white/12">
          <div ref={barFillRef} className="h-full w-full bg-bronze" />
        </div>
      </div>
    </div>
  );
}
