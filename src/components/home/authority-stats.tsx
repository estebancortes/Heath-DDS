"use client";

import { useLayoutEffect, useRef } from "react";
import { authorityIntro, authorityStats } from "@/content/home";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { getGsap } from "@/lib/gsap";

type CounterSpec =
  | {
      end: number;
      decimals: number;
      suffix: string;
    }
  | null;

function parseCounter(value: string): CounterSpec {
  if (/^\d[\d,]*\+$/.test(value)) {
    return {
      end: Number(value.replace(/[,+]/g, "")),
      decimals: 0,
      suffix: "+",
    };
  }

  if (/^\d+(\.\d+)?$/.test(value)) {
    const decimals = value.includes(".") ? value.split(".")[1].length : 0;
    return {
      end: Number(value),
      decimals,
      suffix: "",
    };
  }

  return null;
}

function formatCounter(spec: Exclude<CounterSpec, null>, value: number) {
  const rounded =
    spec.decimals > 0 ? value.toFixed(spec.decimals) : Math.round(value).toLocaleString("en-US");
  return `${rounded}${spec.suffix}`;
}

function renderAnimatedTitle(title: string) {
  return title.split(" ").map((word, wordIndex, words) => (
    <span key={`${word}-${wordIndex}`} className="mr-[0.16em] inline-flex whitespace-nowrap last:mr-0">
      {Array.from(word).map((char, charIndex) => (
        <span key={`${word}-${char}-${charIndex}`} data-authority-char className="inline-block">
          {char}
        </span>
      ))}
      {wordIndex < words.length - 1 ? <span aria-hidden="true" className="w-[0.16em]" /> : null}
    </span>
  ));
}

export function AuthorityStats() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const valueRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const section = sectionRef.current;
      if (!section) return;

      const { gsap } = await getGsap();
      if (cancelled) return;

      const chars = section.querySelectorAll<HTMLElement>("[data-authority-char]");
      const description = section.querySelector<HTMLElement>("[data-authority-description]");
      const cards = section.querySelectorAll<HTMLElement>("[data-authority-card]");

      const assignFinalValues = () => {
        valueRefs.current.forEach((element, index) => {
          if (!element) return;
          element.textContent = authorityStats[index].value;
        });
      };

      if (prefersReducedMotion) {
        assignFinalValues();
        gsap.set([chars, cards], { autoAlpha: 1, y: 0, yPercent: 0 });
        if (description) {
          gsap.set(description, { autoAlpha: 1, y: 0, yPercent: 0 });
        }
        return;
      }

      const ctx = gsap.context(() => {
        assignFinalValues();

        gsap.set(chars, {
          autoAlpha: 0,
          yPercent: 70,
        });
        if (description) {
          gsap.set(description, { autoAlpha: 0, y: 18 });
        }
        gsap.set(cards, { autoAlpha: 0, y: 24 });

        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: section,
            start: "top 76%",
            once: true,
          },
        });

        timeline.to(chars, {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.72,
          stagger: 0.014,
        });

        if (description) {
          timeline.to(
            description,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
            },
            0.22,
          );
        }

        timeline.to(
          cards,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.08,
          },
          0.32,
        );

        valueRefs.current.forEach((element, index) => {
          if (!element) return;

          const spec = parseCounter(authorityStats[index].value);
          if (!spec) {
            element.textContent = authorityStats[index].value;
            return;
          }

          const state = { value: 0 };
          gsap.to(state, {
            value: spec.end,
            duration: 1.5 + index * 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 76%",
              once: true,
            },
            onUpdate: () => {
              element.textContent = formatCounter(spec, state.value);
            },
            onComplete: () => {
              element.textContent = authorityStats[index].value;
            },
          });
        });
      }, section);

      cleanup = () => ctx.revert();
    };

    void init();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [prefersReducedMotion]);

  return (
    <SectionShell className="py-16 md:py-20">
      <Container>
        <div
          ref={sectionRef}
          className="grid gap-6 border-y border-line py-10 md:gap-8 md:py-12 lg:grid-cols-[1.18fr_repeat(3,minmax(0,1fr))] lg:items-end"
        >
          <div className="pr-4">
            <h2 className="mt-4 max-w-3xl font-display text-[2.8rem] leading-[0.92] tracking-[-0.045em] text-ink md:text-[4.6rem]">
              {renderAnimatedTitle(authorityIntro.title)}
            </h2>
            {authorityIntro.description ? (
              <p data-authority-description className="mt-5 max-w-md text-ink/68">
                {authorityIntro.description}
              </p>
            ) : null}
          </div>

          {authorityStats.map((stat, index) => (
            <article
              key={stat.label}
              data-authority-card
              className="border-t border-line pt-4 lg:border-t-0 lg:pt-0"
            >
              <p className="font-display text-[3rem] leading-none tracking-[-0.05em] text-ink md:text-[4.75rem]">
                <span
                  ref={(element) => {
                    valueRefs.current[index] = element;
                  }}
                >
                  {stat.value}
                </span>
              </p>
              <p className="mt-4 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-ink">
                {stat.label}
              </p>
              {stat.description ? (
                <p className="mt-3 max-w-[16rem] text-sm leading-7 text-ink/68">{stat.description}</p>
              ) : null}
            </article>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
