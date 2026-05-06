"use client";

import { useLayoutEffect, useRef } from "react";
import { authorityIntro, authorityStats } from "@/content/home";
import { Container } from "@/components/ui/container";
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
  const shellRef = useRef<HTMLElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const valueRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const shell = shellRef.current;
      const section = sectionRef.current;
      if (!shell || !section) return;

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
        gsap.set(shell, { autoAlpha: 1, y: 0 });
        gsap.set([chars, cards], { autoAlpha: 1, y: 0, yPercent: 0 });
        if (description) {
          gsap.set(description, { autoAlpha: 1, y: 0, yPercent: 0 });
        }
        return;
      }

      const ctx = gsap.context(() => {
        assignFinalValues();
        gsap.set(shell, { autoAlpha: 1, y: 0 });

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
    <section
      ref={shellRef}
      className="bg-hero-light-field relative z-30 -mt-[100svh] min-h-[250svh] overflow-visible py-0 text-ink lg:bg-[#07090c] lg:text-ivory"
    >
      <div className="sticky top-0 min-h-[100svh] overflow-hidden py-8 md:py-20">
        <div className="absolute inset-0 hidden bg-[#07090c] lg:block" aria-hidden="true">
          <video
            autoPlay={!prefersReducedMotion}
            loop={!prefersReducedMotion}
            muted
            playsInline
            preload="auto"
            poster={authorityIntro.media.posterSrc}
            className="h-full w-full object-cover"
            style={{ objectPosition: authorityIntro.media.objectPosition }}
            aria-hidden="true"
            role="presentation"
          >
            <source src={authorityIntro.media.videoSrc} type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-hero-light-field lg:hidden" aria-hidden="true">
          <div className="grain opacity-[0.04]" />
        </div>
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(7,9,12,0.86)_0%,rgba(7,9,12,0.62)_46%,rgba(7,9,12,0.82)_100%)] lg:block" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(7,9,12,0.82)_0%,rgba(7,9,12,0.28)_44%,rgba(7,9,12,0.9)_100%)] lg:block" />

        <Container className="relative z-10 flex min-h-[100svh] items-start pt-[7svh] md:min-h-[calc(100svh-10rem)] md:items-center md:pt-0">
          <div
            ref={sectionRef}
            className="grid w-full gap-6 border-t border-ink/14 pt-5 md:gap-16 md:border-y md:py-16 lg:gap-20 lg:border-white/18"
          >
            <div className="grid gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(24rem,0.72fr)] lg:items-end lg:gap-16">
              <h2 className="max-w-[38rem] font-display text-[2.75rem] leading-[0.91] tracking-[-0.035em] text-ink min-[390px]:text-[3rem] md:text-[5.2rem] lg:text-[5.85rem] lg:text-ivory">
                <span className="lg:hidden">{authorityIntro.title}</span>
                <span className="hidden lg:block">{renderAnimatedTitle(authorityIntro.title)}</span>
              </h2>
              {authorityIntro.description ? (
                <p
                  data-authority-description
                  className="max-w-[38rem] text-[1.02rem] font-semibold leading-7 text-ink/72 min-[390px]:text-[1.08rem] md:text-[1.38rem] md:leading-10 lg:text-ivory/88"
                >
                  {authorityIntro.description}
                </p>
              ) : null}
            </div>

            <div className="grid gap-2 md:grid-cols-3 md:gap-0">
              {authorityStats.map((stat, index) => (
                <article
                  key={stat.label}
                  data-authority-card
                  className="grid grid-cols-[minmax(8.75rem,0.45fr)_1fr] items-end gap-4 border-t border-ink/14 py-4 md:block md:border-r md:px-8 md:py-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0 lg:border-white/18"
                >
                  <p className="font-display text-[3.15rem] leading-none tracking-[-0.04em] text-ink min-[390px]:text-[3.45rem] md:text-[5.2rem] lg:text-[6.1rem] lg:text-ivory">
                    <span
                      ref={(element) => {
                        valueRefs.current[index] = element;
                      }}
                    >
                      {stat.value}
                    </span>
                  </p>
                  <p className="pb-1 text-right text-[0.62rem] font-bold uppercase leading-5 tracking-[0.22em] text-ink/58 md:mt-5 md:text-left md:text-[0.76rem] lg:text-ivory/72">
                    {stat.label}
                  </p>
                  {stat.description ? (
                    <p className="mt-3 max-w-[16rem] text-sm leading-7 text-ink/64 lg:text-ivory/68">
                      {stat.description}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>

            <div
              aria-hidden="true"
              className="relative min-h-[18svh] overflow-hidden border-t border-ink/14 lg:hidden"
            >
              <div className="absolute inset-x-0 top-8 font-display text-[3.2rem] font-bold uppercase leading-none tracking-[-0.04em] text-ink/[0.045] min-[390px]:text-[3.8rem]">
                18 years / 200,000+
              </div>
              <div className="absolute bottom-2 right-0 h-20 w-20 rounded-full border border-ink/10" />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
