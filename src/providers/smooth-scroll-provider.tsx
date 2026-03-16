"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { getGsap } from "@/lib/gsap";

type LenisInstance = {
  raf: (time: number) => void;
  on: (event: "scroll", callback: () => void) => void;
  scrollTo: (target: number, options?: { immediate?: boolean }) => void;
  destroy: () => void;
};

type SmoothScrollContextValue = {
  lenis: LenisInstance | null;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
});

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [lenis, setLenis] = useState<LenisInstance | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setLenis(null);
      return;
    }

    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
        import("lenis"),
        getGsap(),
      ]);

      if (cancelled) return;

      const instance = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
        duration: 1.15,
        anchors: {
          offset: -96,
        },
      }) as LenisInstance;

      // GSAP drives the RAF so ScrollTrigger and Lenis share a single clock.
      const update = (time: number) => {
        instance.raf(time * 1000);
      };
      const refreshScroll = () => ScrollTrigger.refresh();

      instance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);
      window.addEventListener("load", refreshScroll);
      requestAnimationFrame(refreshScroll);
      setLenis(instance);

      cleanup = () => {
        gsap.ticker.remove(update);
        window.removeEventListener("load", refreshScroll);
        instance.destroy();
        setLenis(null);
      };
    };

    void init();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!prefersReducedMotion) {
      lenis?.scrollTo(0, { immediate: true });
    }
  }, [lenis, pathname, prefersReducedMotion]);

  const value = useMemo(() => ({ lenis }), [lenis]);

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
