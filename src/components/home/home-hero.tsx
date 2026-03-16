"use client";

import { useLayoutEffect, useRef } from "react";
import { heroContent } from "@/content/home";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { getGsap } from "@/lib/gsap";

export function HomeHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const leftPanelRef = useRef<HTMLDivElement | null>(null);
  const washRef = useRef<HTMLDivElement | null>(null);
  const videoPaneRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const renderTitleLines = () =>
    heroContent.titleLines.map((line, index) => {
      const toneClass = index === 0 ? "" : "lg:italic";

      return (
        <span key={line} data-hero-line className="relative block w-full overflow-hidden text-center">
          <span className={`block w-full text-white lg:text-ink ${toneClass}`.trim()}>{line}</span>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 hidden w-full text-ivory lg:block ${toneClass}`.trim()}
            style={{ clipPath: "inset(0 0 0 var(--hero-title-split, 50%))" }}
          >
            {line}
          </span>
        </span>
      );
    });

  useLayoutEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const section = sectionRef.current;
      const copy = copyRef.current;
      const title = titleRef.current;
      const leftPanel = leftPanelRef.current;
      const wash = washRef.current;
      const videoPane = videoPaneRef.current;
      const backgrounds = section?.querySelectorAll<HTMLElement>("[data-hero-background]");

      if (!section || !copy || !title || !backgrounds?.length || !leftPanel || !wash || !videoPane) {
        return;
      }

      const { gsap } = await getGsap();
      if (cancelled) return;

      const titleLines = copy.querySelectorAll("[data-hero-line]");
      const copyChildren = copy.querySelectorAll("[data-hero-copy]");
      const updateTitleSplit = () => {
        if (window.innerWidth < 1024) {
          title.style.removeProperty("--hero-title-split");
          return;
        }

        const rect = title.getBoundingClientRect();
        const split = Math.max(0, Math.min(rect.width, window.innerWidth / 2 - rect.left));
        title.style.setProperty("--hero-title-split", `${split}px`);
      };

      if (prefersReducedMotion) {
        updateTitleSplit();
        gsap.set([titleLines, copyChildren, backgrounds, leftPanel, wash, videoPane], {
          autoAlpha: 1,
          y: 0,
          yPercent: 0,
          scale: 1,
        });
        gsap.set(wash, { scaleX: 1 });
        cleanup = () => window.removeEventListener("resize", updateTitleSplit);
        return;
      }

      const ctx = gsap.context(() => {
        updateTitleSplit();
        window.addEventListener("resize", updateTitleSplit);

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .fromTo(
            leftPanel,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.72, ease: "power2.out" },
          )
          .fromTo(
            videoPane,
            { autoAlpha: 0.2 },
            { autoAlpha: 1, duration: 0.82, ease: "power2.out" },
            0,
          )
          .fromTo(
            wash,
            { autoAlpha: 0.86, scaleX: 1 },
            { autoAlpha: 1, scaleX: 1, duration: 0.72, ease: "power2.out" },
            0,
          )
          .fromTo(
            backgrounds,
            { autoAlpha: 0.22, scale: 1.02 },
            { autoAlpha: 1, scale: 1, duration: 0.96, ease: "power2.out" },
            0,
          )
          .fromTo(
            titleLines,
            { autoAlpha: 0, yPercent: 108 },
            { autoAlpha: 1, yPercent: 0, duration: 1.02, stagger: 0.1, ease: "power4.out" },
            0.34,
          )
          .fromTo(
            copyChildren,
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.72, stagger: 0.06 },
            0.6,
          );

        const mm = gsap.matchMedia();

        mm.add("(min-width: 1024px)", () => {
          const transitionEnd = () => `+=${Math.round(window.innerHeight * 0.58)}`;

          const exitTimeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: transitionEnd,
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          });

          exitTimeline
            .to(
              wash,
              {
                scaleX: 2.06,
                autoAlpha: 1,
                transformOrigin: "left center",
              },
              0,
            )
            .to(
              videoPane,
              {
                autoAlpha: 0.38,
              },
              0,
            )
            .to(
              title,
              {
                autoAlpha: 0,
                yPercent: -4,
              },
              0,
            )
            .to(
              copyChildren,
              {
                autoAlpha: 0,
                y: -16,
                stagger: 0.02,
              },
              0,
            );
        });

        mm.add("(max-width: 1023px)", () => {
          const mobileTransitionEnd = () => `+=${Math.round(window.innerHeight * 0.52)}`;

          const mobileExitTimeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: mobileTransitionEnd,
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          });

          mobileExitTimeline
            .to(
              title,
              {
                autoAlpha: 0,
                yPercent: -4,
              },
              0,
            )
            .to(
              copyChildren,
              {
                autoAlpha: 0,
                y: -14,
                stagger: 0.02,
              },
              0,
            );
        });
      }, section);

      cleanup = () => {
        window.removeEventListener("resize", updateTitleSplit);
        ctx.revert();
      };
    };

    void init();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [prefersReducedMotion]);

  return (
    <section id="hero" ref={sectionRef} className="relative isolate bg-[#07090c] text-ivory">
      <div className="relative min-h-[132svh] md:min-h-[146svh]">
        <div className="sticky top-0 z-10 min-h-[100svh] overflow-hidden">
          <div className="absolute inset-0 lg:hidden" aria-hidden="true">
            <div data-hero-background className="absolute inset-0">
              <video
                autoPlay={!prefersReducedMotion}
                loop={!prefersReducedMotion}
                muted
                playsInline
                aria-hidden="true"
                role="presentation"
                poster={heroContent.media.posterSrc}
                preload="metadata"
                className="h-full w-full object-cover"
                style={{ objectPosition: heroContent.media.objectPosition }}
              >
                <source src={heroContent.media.videoSrc} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,12,0.24)_0%,rgba(7,9,12,0.48)_28%,rgba(7,9,12,0.86)_72%,rgba(7,9,12,0.97)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(167,124,71,0.2),transparent_26%),radial-gradient(circle_at_84%_8%,rgba(167,124,71,0.14),transparent_28%)]" />
            </div>
          </div>

          <div className="absolute inset-0 hidden lg:grid lg:grid-cols-2" aria-hidden="true">
            <div ref={leftPanelRef} className="bg-hero-light-field relative overflow-hidden">
              <div className="grain opacity-[0.04]" />
            </div>

            <div ref={videoPaneRef} className="relative bg-[#07090c]">
              <div data-hero-background className="absolute inset-0">
                <video
                  autoPlay={!prefersReducedMotion}
                  loop={!prefersReducedMotion}
                  muted
                  playsInline
                  aria-hidden="true"
                  role="presentation"
                  poster={heroContent.media.posterSrc}
                  preload="metadata"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: heroContent.media.objectPosition }}
                >
                  <source src={heroContent.media.videoSrc} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,12,0.14)_0%,rgba(7,9,12,0.3)_24%,rgba(7,9,12,0.7)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,9,12,0.08)_0%,rgba(7,9,12,0.22)_24%,rgba(7,9,12,0.58)_100%)]" />
              </div>
            </div>
          </div>

          <div
            ref={washRef}
            aria-hidden="true"
            className="bg-hero-light-field pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 origin-left lg:block"
          />

          <div className="pointer-events-none absolute right-[-6rem] top-8 h-[18rem] w-[18rem] rounded-full border border-bronze/10 bg-bronze/10 blur-3xl md:h-[24rem] md:w-[24rem] lg:right-[4vw] lg:top-16 lg:h-[28rem] lg:w-[28rem]" />

          <Container className="relative flex min-h-[100svh] items-center justify-center py-28 md:py-32 lg:py-24">
            <div
              ref={copyRef}
              className="relative z-10 max-w-[22rem] sm:max-w-3xl lg:w-full lg:max-w-none lg:pt-20"
            >
              <div className="flex flex-col items-center text-center">
                <p
                  data-hero-copy
                  className="mb-8 inline-flex rounded-full border border-white/10 bg-white/8 px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.34em] text-white/72 backdrop-blur lg:border-black/10 lg:bg-white/36 lg:text-ink/72"
                >
                  {heroContent.eyebrow}
                </p>

                <div className="relative w-full">
                  <div className="flex justify-center px-4 sm:px-6 lg:px-0">
                    <h1
                      ref={titleRef}
                      className="flex w-fit max-w-[calc(100vw-1.5rem)] flex-col items-center text-center font-display text-[4rem] leading-[0.84] tracking-[-0.065em] text-white sm:max-w-[calc(100vw-3rem)] sm:text-[5.25rem] lg:max-w-[calc(100vw-8rem)] lg:text-[clamp(5.7rem,6.3vw,7.3rem)] xl:text-[7.75rem]"
                    >
                      {renderTitleLines()}
                    </h1>
                  </div>
                </div>

                <p
                  data-hero-copy
                  className="mt-7 max-w-2xl text-base leading-8 text-white/72 md:text-[1.08rem] md:leading-9 lg:text-ink/68"
                >
                  {heroContent.description}
                </p>

                <div data-hero-copy className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
                  <ButtonLink
                    href={heroContent.primaryHref}
                    variant="dark"
                    className="bg-ivory text-ink lg:bg-ink lg:text-ivory lg:hover:bg-ember"
                  >
                    {heroContent.primaryLabel}
                  </ButtonLink>
                  <ButtonLink
                    href={heroContent.secondaryHref}
                    variant="secondary"
                    className="border-white/14 text-white lg:border-black/10 lg:text-ink lg:hover:bg-black/5"
                  >
                    {heroContent.secondaryLabel}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
