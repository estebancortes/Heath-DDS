"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const BAR_DURATION_MS = 620;
const EXIT_DELAY_MS = 120;
const EXIT_DURATION_MS = 800;

export function HomeLoader({ onComplete }: { onComplete?: () => void }) {
  const [shouldRender, setShouldRender] = useState(true);
  const [fillBar, setFillBar] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!shouldRender) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const fillFrame = window.requestAnimationFrame(() => {
      setFillBar(true);
    });

    const exitDelay = prefersReducedMotion ? 60 : EXIT_DELAY_MS;
    const fillDuration = prefersReducedMotion ? 280 : BAR_DURATION_MS;
    const exitDuration = prefersReducedMotion ? 180 : EXIT_DURATION_MS;

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, fillDuration + exitDelay);

    const completeTimer = window.setTimeout(() => {
      setShouldRender(false);
      onComplete?.();
    }, fillDuration + exitDelay + exitDuration);

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      window.cancelAnimationFrame(fillFrame);
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete, prefersReducedMotion, shouldRender]);

  if (!shouldRender) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 80,
        display: "grid",
        placeItems: "center",
        background: "var(--ink)",
        opacity: isExiting ? 0 : 1,
        transform: isExiting ? "translate3d(0, 100%, 0)" : "translate3d(0, 0, 0)",
        transition: prefersReducedMotion
          ? "opacity 180ms linear"
          : "transform 800ms cubic-bezier(0.22, 1, 0.36, 1), opacity 80ms linear 660ms",
      }}
    >
      <div
        style={{
          display: "grid",
          justifyItems: "center",
          rowGap: "2rem",
        }}
      >
        <span
          style={{
            display: "block",
            color: "#f4efe7",
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "clamp(3.25rem, 4vw, 4.9rem)",
            fontWeight: 600,
            letterSpacing: "0.18em",
            lineHeight: 1,
          }}
        >
          HH
        </span>

        <div
          style={{
            width: "13rem",
            height: "4px",
            overflow: "hidden",
            borderRadius: "999px",
            background: "rgba(244, 239, 231, 0.18)",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "#d6c1a0",
              transform: fillBar ? "scaleX(1)" : "scaleX(0)",
              transformOrigin: "left center",
              transition: `transform ${prefersReducedMotion ? 280 : BAR_DURATION_MS}ms ${
                prefersReducedMotion ? "linear" : "cubic-bezier(0.32, 0, 0.08, 1)"
              }`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
