"use client";

import { meetHeathContent } from "@/content/home";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function MeetHeath() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="about-heath"
      className="relative z-40 -mt-[100svh] min-h-[230svh] overflow-visible bg-[#07090c] py-0 text-ivory"
    >
      <div className="sticky top-0 min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-[#07090c]" aria-hidden="true">
          <video
            autoPlay={!prefersReducedMotion}
            loop={!prefersReducedMotion}
            muted
            playsInline
            preload="auto"
            poster={meetHeathContent.media.posterSrc}
            className="h-full w-full object-cover"
            style={{ filter: "brightness(0.56) saturate(0.82)", objectPosition: meetHeathContent.media.objectPosition }}
            aria-hidden="true"
            role="presentation"
          >
            <source src={meetHeathContent.media.videoSrc} type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,9,12,0.92)_0%,rgba(7,9,12,0.72)_42%,rgba(7,9,12,0.42)_72%,rgba(7,9,12,0.86)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,12,0.86)_0%,rgba(7,9,12,0.24)_44%,rgba(7,9,12,0.92)_100%)]" />

        <Container className="relative z-10 flex min-h-[100svh] items-center py-16 md:py-20">
          <div className="w-full max-w-4xl border-y border-white/14 py-12 md:py-16">
            {meetHeathContent.eyebrow ? (
              <Reveal>
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.32em] text-sand">
                  {meetHeathContent.eyebrow}
                </p>
              </Reveal>
            ) : null}

            <Reveal delay={0.06}>
              <h2 className="max-w-4xl font-display text-[3rem] leading-[0.92] tracking-[-0.045em] text-ivory md:text-[5rem]">
                {meetHeathContent.title}
              </h2>
            </Reveal>

            {meetHeathContent.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={0.12 + index * 0.06}>
                <p className="mt-8 max-w-[42rem] text-[1.05rem] font-semibold leading-8 text-white/84 md:text-[1.34rem] md:leading-10">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="mt-9">
                <ButtonLink href={meetHeathContent.primaryHref}>
                  {meetHeathContent.primaryLabel}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
