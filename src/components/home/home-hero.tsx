"use client";

import { useLayoutEffect, useRef } from "react";
import { heroContent } from "@/content/home";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { getGsap } from "@/lib/gsap";

export function HomeHero({ introReady = true }: { introReady?: boolean }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const leftPanelRef = useRef<HTMLDivElement | null>(null);
  const leftShadeRef = useRef<HTMLDivElement | null>(null);
  const washRef = useRef<HTMLDivElement | null>(null);
  const videoPaneRef = useRef<HTMLDivElement | null>(null);
  const videoTakeoverRef = useRef<HTMLDivElement | null>(null);
  const videoTakeoverMediaRef = useRef<HTMLVideoElement | null>(null);
  const videoTakeoverShadeRef = useRef<HTMLDivElement | null>(null);
  const mobilePhraseShadeRef = useRef<HTMLDivElement | null>(null);
  const phraseWrapRef = useRef<HTMLDivElement | null>(null);
  const phraseRef = useRef<HTMLParagraphElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const renderDesktopTitleLine = (line: string, index: number) => {
    const toneClass = index === 0 ? "lg:whitespace-nowrap" : "lg:whitespace-nowrap lg:italic";

    return (
      <span
        key={line}
        data-hero-line
        className="relative hidden w-full overflow-hidden text-center lg:block lg:overflow-visible"
      >
        <span className={`block w-full font-bold text-white lg:text-ink ${toneClass}`.trim()}>{line}</span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 hidden w-full font-bold text-ivory [text-shadow:0_2px_28px_rgba(7,9,12,0.42)] lg:block ${toneClass}`.trim()}
          style={{ clipPath: "inset(0 0 0 var(--hero-title-split, 50%))" }}
        >
          {line}
        </span>
      </span>
    );
  };

  const renderMobileTitleLine = (line: string) => (
    <span key={line} data-hero-line className="relative block w-full overflow-hidden text-center lg:hidden">
      <span className="block w-full whitespace-nowrap font-bold text-white">{line}</span>
    </span>
  );

  const renderTitleLines = () => [
    renderMobileTitleLine("Heath"),
    renderMobileTitleLine("Hendrickson, DDS"),
    renderMobileTitleLine("Dentistry with"),
    renderMobileTitleLine("Purpose"),
    ...heroContent.titleLines.map((line, index) => renderDesktopTitleLine(line, index)),
  ];

  useLayoutEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const section = sectionRef.current;
      const copy = copyRef.current;
      const title = titleRef.current;
      const leftPanel = leftPanelRef.current;
      const leftShade = leftShadeRef.current;
      const wash = washRef.current;
      const videoPane = videoPaneRef.current;
      const videoTakeover = videoTakeoverRef.current;
      const videoTakeoverMedia = videoTakeoverMediaRef.current;
      const videoTakeoverShade = videoTakeoverShadeRef.current;
      const mobilePhraseShade = mobilePhraseShadeRef.current;
      const phraseWrap = phraseWrapRef.current;
      const phrase = phraseRef.current;
      const backgrounds = section?.querySelectorAll<HTMLElement>("[data-hero-background]");
      const videos = section?.querySelectorAll<HTMLVideoElement>("[data-hero-video]");

      if (
        !section ||
        !copy ||
        !title ||
        !backgrounds?.length ||
        !leftPanel ||
        !leftShade ||
        !wash ||
        !videoPane ||
        !videoTakeover ||
        !videoTakeoverMedia ||
        !videoTakeoverShade ||
        !mobilePhraseShade ||
        !phraseWrap ||
        !phrase
      ) {
        return;
      }

      const { gsap, SplitText } = await getGsap();
      if (cancelled) return;

      const titleLines = gsap.utils
        .toArray<HTMLElement>(copy.querySelectorAll("[data-hero-line]"))
        .filter((line) => window.getComputedStyle(line).display !== "none");
      const copyChildren = copy.querySelectorAll("[data-hero-copy]");
      const splitPhrase = SplitText.create(phrase, {
        type: "words",
        wordsClass: "hero-phrase-word",
      });
      const phraseWords = splitPhrase.words;
      const videoCleanupFns: Array<() => void> = [];

      const updateTitleSplit = () => {
        if (window.innerWidth < 1024) {
          title.style.removeProperty("--hero-title-split");
          return;
        }

        const rect = title.getBoundingClientRect();
        const clamp = gsap.utils.clamp(0, rect.width);
        const split = clamp(window.innerWidth / 2 - rect.left);
        title.style.setProperty("--hero-title-split", `${split}px`);
      };

      const playVideos = () => {
        if (prefersReducedMotion || !videos?.length) return;

        videos.forEach((video) => {
          video.muted = true;
          video.defaultMuted = true;
          video.playsInline = true;
          video.preload = "auto";

          const attemptPlay = () => {
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.catch(() => {});
            }
          };

          attemptPlay();

          if (video.readyState < 2) {
            video.addEventListener("loadeddata", attemptPlay);
            video.addEventListener("canplay", attemptPlay);
            videoCleanupFns.push(() => {
              video.removeEventListener("loadeddata", attemptPlay);
              video.removeEventListener("canplay", attemptPlay);
            });
          }
        });
      };

      if (prefersReducedMotion) {
        updateTitleSplit();
        gsap.set(copy, { autoAlpha: introReady ? 1 : 0 });
        gsap.set(
          [titleLines, copyChildren, backgrounds, leftPanel, leftShade, wash, videoPane, videoTakeoverShade],
          {
            autoAlpha: 1,
            y: 0,
            yPercent: 0,
            scale: 1,
          },
        );
        gsap.set(wash, { scaleX: 1 });
        gsap.set(videoTakeover, { autoAlpha: 0 });
        gsap.set(mobilePhraseShade, { autoAlpha: 0 });
        gsap.set(phraseWrap, { autoAlpha: 0 });
        cleanup = () => {
          window.removeEventListener("resize", updateTitleSplit);
          videoCleanupFns.forEach((dispose) => dispose());
          splitPhrase.revert();
        };
        return;
      }

      const ctx = gsap.context(() => {
        updateTitleSplit();
        window.addEventListener("resize", updateTitleSplit);
        playVideos();
        gsap.set(copy, { autoAlpha: 1 });
        gsap.set(videoTakeover, {
          autoAlpha: 1,
          xPercent: 50,
          force3D: true,
        });
        gsap.set(leftShade, { autoAlpha: 0 });
        gsap.set(videoTakeoverShade, { autoAlpha: 0.2 });
        gsap.set(mobilePhraseShade, { autoAlpha: 0 });
        gsap.set(phraseWrap, { autoAlpha: 0 });
        gsap.set(videoTakeoverMedia, { filter: "brightness(0.72) saturate(0.9)" });
        gsap.set(phraseWords, {
          color: "rgba(244, 239, 231, 0.24)",
          autoAlpha: 1,
        });
        gsap.set([leftPanel, videoPane, wash, backgrounds], { autoAlpha: 1, scale: 1 });
        gsap.set(titleLines, { autoAlpha: 0, yPercent: 108 });
        gsap.set(copyChildren, { autoAlpha: 0, y: 18 });

        const introTimeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          paused: !introReady,
        });

        introTimeline
          .to(
            titleLines,
            { autoAlpha: 1, yPercent: 0, duration: 1.02, stagger: 0.1, ease: "power4.out" },
            0,
          )
          .to(
            copyChildren,
            { autoAlpha: 1, y: 0, duration: 0.72, stagger: 0.06 },
            0.26,
          );

        const mm = gsap.matchMedia();

        mm.add("(min-width: 1024px)", () => {
          const transitionEnd = () => `+=${Math.round(window.innerHeight * 1.06)}`;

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
            .addLabel("copy-out", 0)
            .to(
              title,
              {
                autoAlpha: 0,
                yPercent: -8,
                duration: 0.08,
              },
              "copy-out",
            )
            .to(
              copyChildren,
              {
                autoAlpha: 0,
                y: -18,
                stagger: 0.01,
                duration: 0.08,
              },
              "copy-out",
            )
            .addLabel("video-takeover", 0.04)
            .to(
              leftShade,
              {
                autoAlpha: 1,
                duration: 0.5,
                ease: "none",
              },
              "video-takeover",
            )
            .to(
              videoTakeover,
              {
                xPercent: 0,
                duration: 0.5,
                ease: "none",
              },
              "video-takeover",
            )
            .addLabel("phrase", 0.42)
            .to(
              videoTakeoverShade,
              {
                autoAlpha: 0.72,
                duration: 0.22,
              },
              "phrase",
            )
            .to(
              videoTakeoverMedia,
              {
                filter: "brightness(0.48) saturate(0.8)",
                duration: 0.22,
              },
              "phrase",
            )
            .to(
              phraseWrap,
              {
                autoAlpha: 1,
                duration: 0.12,
              },
              "phrase",
            )
            .to(
              phraseWords,
              {
                color: "rgba(244, 239, 231, 0.96)",
                stagger: {
                  each: 0.05,
                  from: "start",
                },
                duration: 0.34,
              },
              "phrase",
            );
        });

        mm.add("(max-width: 1023px)", () => {
          const mobileTransitionEnd = () => `+=${Math.round(window.innerHeight * 0.88)}`;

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

          gsap.set(videoTakeover, { autoAlpha: 0 });

          mobileExitTimeline
            .addLabel("copy-out", 0)
            .to(
              title,
              {
                autoAlpha: 0,
                yPercent: -10,
                duration: 0.14,
              },
              "copy-out",
            )
            .to(
              copyChildren,
              {
                autoAlpha: 0,
                y: -20,
                stagger: 0.01,
                duration: 0.12,
              },
              "copy-out",
            )
            .addLabel("phrase", 0.26)
            .to(
              mobilePhraseShade,
              {
                autoAlpha: 1,
                duration: 0.16,
              },
              "phrase",
            )
            .to(
              phraseWrap,
              {
                autoAlpha: 1,
                duration: 0.12,
              },
              "phrase",
            )
            .to(
              phraseWords,
              {
                color: "rgba(244, 239, 231, 0.9)",
                stagger: {
                  each: 0.05,
                  from: "start",
                },
                duration: 0.34,
              },
              "phrase",
            );
        });
      }, section);

      cleanup = () => {
        window.removeEventListener("resize", updateTitleSplit);
        videoCleanupFns.forEach((dispose) => dispose());
        splitPhrase.revert();
        ctx.revert();
      };
    };

    void init();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [introReady, prefersReducedMotion]);

  return (
    <section id="hero" ref={sectionRef} className="relative isolate bg-ink text-ivory">
      <div className="relative min-h-[290svh] md:min-h-[310svh]">
        <div className="sticky top-0 z-10 min-h-[100svh] overflow-hidden">
          <div className="absolute inset-0 lg:hidden" aria-hidden="true">
            <div
              data-hero-background
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${heroContent.media.posterSrc})` }}
            >
              <video
                data-hero-video
                autoPlay={!prefersReducedMotion}
                loop={!prefersReducedMotion}
                muted
                playsInline
                aria-hidden="true"
                role="presentation"
                poster={heroContent.media.posterSrc}
                preload="auto"
                className="h-full w-full object-cover"
                style={{ filter: "brightness(0.78) saturate(0.92)", objectPosition: heroContent.media.objectPosition }}
              >
                <source src={heroContent.media.videoSrc} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,12,0.24)_0%,rgba(7,9,12,0.48)_28%,rgba(7,9,12,0.86)_72%,rgba(7,9,12,0.97)_100%)]" />
              <div
                ref={mobilePhraseShadeRef}
                className="absolute inset-0 opacity-0 bg-[linear-gradient(180deg,rgba(7,9,12,0.58)_0%,rgba(7,9,12,0.7)_44%,rgba(7,9,12,0.94)_100%)]"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(167,124,71,0.2),transparent_26%),radial-gradient(circle_at_84%_8%,rgba(167,124,71,0.14),transparent_28%)]" />
            </div>
          </div>

          <div className="absolute inset-0 hidden lg:grid lg:grid-cols-2" aria-hidden="true">
            <div ref={leftPanelRef} className="bg-hero-light-field relative overflow-hidden">
              <div
                ref={leftShadeRef}
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,30,24,0.16)_0%,rgba(36,30,24,0.34)_100%)]"
              />
              <div className="grain opacity-[0.04]" />
            </div>

            <div ref={videoPaneRef} className="relative bg-ink">
              <div
                data-hero-background
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${heroContent.media.posterSrc})` }}
              >
                <video
                  data-hero-video
                  autoPlay={!prefersReducedMotion}
                  loop={!prefersReducedMotion}
                  muted
                  playsInline
                  aria-hidden="true"
                  role="presentation"
                  poster={heroContent.media.posterSrc}
                  preload="auto"
                  className="h-full w-full object-cover"
                  style={{ filter: "brightness(0.78) saturate(0.92)", objectPosition: heroContent.media.objectPosition }}
                >
                  <source src={heroContent.media.videoSrc} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,12,0.14)_0%,rgba(7,9,12,0.3)_24%,rgba(7,9,12,0.7)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,9,12,0.08)_0%,rgba(7,9,12,0.22)_24%,rgba(7,9,12,0.58)_100%)]" />
              </div>
            </div>
          </div>

          <div
            ref={videoTakeoverRef}
            className="absolute inset-0 z-10 hidden opacity-0 will-change-transform lg:block"
            aria-hidden="true"
          >
            <div
              data-hero-background
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${heroContent.media.posterSrc})` }}
            >
              <video
                ref={videoTakeoverMediaRef}
                data-hero-video
                autoPlay={!prefersReducedMotion}
                loop={!prefersReducedMotion}
                muted
                playsInline
                aria-hidden="true"
                role="presentation"
                poster={heroContent.media.posterSrc}
                preload="auto"
                className="h-full w-full object-cover"
                style={{ filter: "brightness(0.72) saturate(0.9)", objectPosition: heroContent.media.objectPosition }}
              >
                <source src={heroContent.media.videoSrc} type="video/mp4" />
              </video>
              <div
                ref={videoTakeoverShadeRef}
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,15,12,0.06)_0%,rgba(18,15,12,0.16)_30%,rgba(18,15,12,0.32)_100%)]"
              />
            </div>
          </div>

          <div
            ref={washRef}
            aria-hidden="true"
            className="bg-hero-light-field pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-1/2 origin-left opacity-70 lg:block"
          />

          <div className="pointer-events-none absolute right-[-6rem] top-8 h-[18rem] w-[18rem] rounded-full border border-bronze/10 bg-bronze/10 blur-3xl md:h-[24rem] md:w-[24rem] lg:right-[4vw] lg:top-16 lg:h-[28rem] lg:w-[28rem]" />

          <div
            ref={phraseWrapRef}
            className="pointer-events-none absolute inset-0 z-20 flex items-center opacity-0"
          >
            <Container className="flex w-full justify-start">
              <p
                ref={phraseRef}
                className="max-w-[min(88vw,28rem)] text-left font-display text-[2.1rem] font-bold leading-[1.08] tracking-[-0.018em] text-ivory/18 sm:text-[2.45rem] md:text-[2.75rem] lg:max-w-[58rem] lg:text-[clamp(3.45rem,4.2vw,5.15rem)] lg:font-semibold lg:leading-[1.02] lg:tracking-[-0.04em]"
              >
                {heroContent.overlayPhrase}
              </p>
            </Container>
          </div>

          <Container className="relative flex min-h-[100svh] items-center justify-center py-24 md:py-28 lg:py-20">
            <div
              ref={copyRef}
              className="relative z-10 max-w-[22rem] opacity-0 sm:max-w-3xl md:-translate-y-[3vh] lg:w-full lg:max-w-none lg:-translate-y-[7vh] lg:pt-6"
            >
              <div className="flex flex-col items-center text-center">
                <p
                  data-hero-copy
                  className="mb-6 inline-flex max-w-[min(88vw,22rem)] rounded-full border border-white/32 bg-black/48 px-4 py-2.5 text-center text-[0.6rem] font-semibold uppercase leading-[1.55] tracking-[0.17em] text-white shadow-[0_16px_44px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:text-[0.62rem] lg:mb-8 lg:max-w-none lg:border-black/10 lg:bg-white/36 lg:px-4 lg:py-2 lg:text-[0.64rem] lg:leading-normal lg:tracking-[0.34em] lg:text-ink/72 lg:shadow-none"
                >
                  {heroContent.eyebrow}
                </p>

                <div className="relative w-full">
                  <div className="flex justify-center px-4 sm:px-6 lg:px-0">
                    <h1
                      ref={titleRef}
                      className="flex w-fit max-w-[calc(100vw-1rem)] flex-col items-center text-center font-display text-[3.62rem] font-bold leading-[0.86] tracking-[-0.035em] text-white [text-shadow:0_3px_34px_rgba(0,0,0,0.62)] min-[390px]:text-[3.9rem] sm:max-w-[calc(100vw-3rem)] sm:text-[5.05rem] lg:max-w-[calc(100vw-8rem)] lg:text-[clamp(5.55rem,6.35vw,7.45rem)] lg:leading-[0.82] lg:tracking-[-0.052em] lg:[text-shadow:none] xl:text-[7.8rem]"
                    >
                      {renderTitleLines()}
                    </h1>
                  </div>
                </div>

                {heroContent.description ? (
                  <p
                    data-hero-copy
                    className="mt-7 max-w-2xl text-base leading-8 text-white/72 md:text-[1.08rem] md:leading-9 lg:text-ink/68"
                  >
                    {heroContent.description}
                  </p>
                ) : null}

                <div data-hero-copy className="mt-8 grid w-full max-w-[21rem] grid-cols-1 gap-3 min-[390px]:grid-cols-2 lg:mt-10 lg:flex lg:w-auto lg:max-w-none lg:flex-row lg:gap-4">
                  <ButtonLink
                    href={heroContent.primaryHref}
                    variant="dark"
                    className="w-full justify-center border border-ivory/90 bg-ivory px-4 py-3 !text-ink !tracking-[0.14em] shadow-[0_18px_48px_rgba(244,239,231,0.24)] [&>span:first-child]:whitespace-nowrap lg:w-auto lg:border-transparent lg:bg-ink lg:!text-ivory lg:!tracking-[0.22em] lg:hover:bg-ember"
                  >
                    {heroContent.primaryLabel}
                  </ButtonLink>
                  <ButtonLink
                    href={heroContent.secondaryHref}
                    variant="secondary"
                    className="w-full justify-center border border-ivory/70 bg-black/20 px-4 py-3 !text-ivory !tracking-[0.14em] shadow-[0_18px_44px_rgba(12,16,20,0.2)] backdrop-blur-md hover:bg-white/10 [&>span:first-child]:whitespace-nowrap lg:w-auto lg:border-transparent lg:bg-bone lg:!text-ink lg:!tracking-[0.22em] lg:shadow-[0_18px_44px_rgba(12,16,20,0.16)] lg:hover:bg-ivory"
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
