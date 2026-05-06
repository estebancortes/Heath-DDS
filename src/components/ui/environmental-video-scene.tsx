"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type EnvironmentalVideoSceneProps = {
  videoSrc: string;
  posterSrc?: string;
  alt?: string;
  objectPosition?: string;
  className?: string;
  contentClassName?: string;
  overlayClassName?: string;
  tone?: "dark" | "light";
  priority?: boolean;
  children: React.ReactNode;
};

const overlayClasses = {
  dark:
    "bg-[linear-gradient(90deg,rgba(7,9,12,0.9)_0%,rgba(7,9,12,0.72)_38%,rgba(7,9,12,0.38)_72%,rgba(7,9,12,0.82)_100%),linear-gradient(180deg,rgba(7,9,12,0.08)_0%,rgba(7,9,12,0.62)_100%)]",
  light:
    "bg-[linear-gradient(90deg,rgba(244,239,231,0.96)_0%,rgba(244,239,231,0.9)_30%,rgba(236,226,212,0.68)_54%,rgba(12,16,20,0.18)_74%,rgba(12,16,20,0.46)_100%),linear-gradient(180deg,rgba(12,16,20,0.04)_0%,rgba(12,16,20,0.28)_100%)]",
};

export function EnvironmentalVideoScene({
  videoSrc,
  posterSrc,
  alt: _alt,
  objectPosition = "center",
  className,
  contentClassName,
  overlayClassName,
  tone = "dark",
  priority = false,
  children,
}: EnvironmentalVideoSceneProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const backgroundRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const root = rootRef.current;
      const background = backgroundRef.current;

      if (!root || !background) return;

      const { gsap } = await getGsap();
      if (cancelled) return;

      if (prefersReducedMotion) {
        gsap.set(root, { autoAlpha: 1 });
        gsap.set(background, { scale: 1, yPercent: 0 });
        return;
      }

      const ctx = gsap.context(() => {
        gsap.fromTo(
          root,
          { autoAlpha: 0.5 },
          {
            autoAlpha: 1,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: {
              trigger: root,
              start: "top 86%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          background,
          { yPercent: -1 },
          {
            yPercent: 2,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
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
  }, [prefersReducedMotion]);

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;

    if (!root || !video) return;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
          return;
        }

        video.pause();
      },
      { threshold: 0.35 },
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [prefersReducedMotion, videoSrc]);

  return (
    <div ref={rootRef} className={cn("relative isolate overflow-hidden", className)}>
      <div ref={backgroundRef} aria-hidden="true" className="absolute -inset-[3%]">
        <video
          ref={videoRef}
          muted
          playsInline
          loop={!prefersReducedMotion}
          aria-hidden="true"
          role="presentation"
          tabIndex={-1}
          poster={posterSrc}
          preload={priority ? "auto" : "metadata"}
          className="h-full w-full object-cover"
          style={{ objectPosition }}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        <div className={cn("absolute inset-0", overlayClasses[tone], overlayClassName)} />
      </div>

      <div className={cn("relative z-10", contentClassName)}>{children}</div>
    </div>
  );
}
