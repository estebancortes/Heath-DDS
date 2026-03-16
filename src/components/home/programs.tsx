"use client";

import { useLayoutEffect, useRef } from "react";
import { dentistPrograms, programsIntro } from "@/content/home";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { EnvironmentalVideoScene } from "@/components/ui/environmental-video-scene";
import { SectionShell } from "@/components/ui/section-shell";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { getGsap } from "@/lib/gsap";

export function Programs() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const init = async () => {
      const section = sectionRef.current;
      if (!section) return;

      const { gsap } = await getGsap();
      if (cancelled) return;

      const articles = Array.from(section.querySelectorAll<HTMLElement>("[data-program-article]"));

      if (prefersReducedMotion) {
        gsap.set(articles, { autoAlpha: 1, y: 0 });
        return;
      }

      const ctx = gsap.context(() => {
        articles.forEach((article) => {
          gsap.fromTo(
            article,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.82,
              ease: "power3.out",
              scrollTrigger: {
                trigger: article,
                start: "top 82%",
                once: true,
              },
            },
          );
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
    <SectionShell id="training" tone="dark" className="section-divider">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(167,124,71,0.08),transparent_28%)]" />

      <Container className="relative">
        <div ref={sectionRef} className="grid gap-12 lg:grid-cols-[0.32fr_0.68fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-sand">
                {programsIntro.eyebrow}
              </p>
              <h2 className="mt-6 max-w-sm font-display text-[2.8rem] leading-[0.94] tracking-[-0.04em] text-ivory md:text-[4.4rem]">
                {programsIntro.title}
              </h2>
              <p className="mt-6 max-w-sm text-white/62">
                {programsIntro.description}
              </p>
            </Reveal>
          </div>

          <div className="space-y-12 border-y border-white/10 py-1 lg:space-y-14">
            {dentistPrograms.map((program) => (
              <article
                key={program.title}
                data-program-article
                className="border-b border-white/10 py-0 last:border-b-0"
              >
                {program.media ? (
                  <EnvironmentalVideoScene
                    videoSrc={program.media.videoSrc}
                    posterSrc={program.media.posterSrc}
                    alt={program.media.alt}
                    objectPosition={program.media.objectPosition}
                    tone="dark"
                    className="min-h-[32rem] md:min-h-[35rem]"
                    contentClassName="h-full py-9"
                  >
                    <div className="grid h-full gap-8 px-6 md:px-10 lg:grid-cols-[0.12fr_0.54fr_0.34fr] lg:items-end">
                      <div>
                        <p className="font-display text-[2.8rem] leading-none tracking-[-0.04em] text-bronze md:text-[4.2rem]">
                          {program.number}
                        </p>
                      </div>

                      <div className="max-w-2xl">
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sand">
                          {program.eyebrow}
                        </p>
                        <h3 className="mt-4 max-w-xl font-display text-[2.4rem] leading-[0.98] tracking-[-0.035em] text-ivory md:text-[3.5rem]">
                          {program.title}
                        </h3>
                        <p className="mt-5 max-w-xl text-white/66">{program.description}</p>
                        <p className="mt-6 max-w-xl text-sm leading-7 text-white/48">{program.note}</p>
                      </div>

                      <div className="border-l border-white/10 pl-6">
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sand">
                          {program.media.label}
                        </p>
                        <div className="mt-5 space-y-3">
                          {program.points.map((point) => (
                            <p key={point} className="text-sm leading-7 text-white/70">
                              {point}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </EnvironmentalVideoScene>
                ) : (
                  <div className="grid gap-8 border-t border-white/10 px-0 py-8 lg:grid-cols-[0.14fr_0.52fr_0.34fr]">
                    <div>
                      <p className="font-display text-[2.8rem] leading-none tracking-[-0.04em] text-bronze md:text-[4.2rem]">
                        {program.number}
                      </p>
                    </div>

                    <div>
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sand">
                        {program.eyebrow}
                      </p>
                      <h3 className="mt-4 max-w-xl font-display text-[2.2rem] leading-[1] tracking-[-0.035em] text-ivory md:text-[3.2rem]">
                        {program.title}
                      </h3>
                      <p className="mt-5 max-w-xl text-white/66">{program.description}</p>
                    </div>

                    <div className="grid gap-6 border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                      <p className="font-display text-[1.8rem] leading-[1.02] tracking-[-0.03em] text-white/90 md:text-[2.3rem]">
                        {program.note}
                      </p>

                      <div>
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sand">
                          In practice
                        </p>
                        <div className="mt-5 space-y-3">
                          {program.points.map((point) => (
                            <p key={point} className="text-sm leading-7 text-white/70">
                              {point}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
