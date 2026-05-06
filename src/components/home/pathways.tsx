"use client";

import Link from "next/link";
import { pathways, pathwaysScene } from "@/content/home";
import { RevealGroup } from "@/components/motion/reveal-group";
import { Container } from "@/components/ui/container";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function Pathways() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="pathways"
      className="relative z-50 -mt-[100svh] min-h-[230svh] overflow-visible bg-[#07090c] py-0 text-ivory"
    >
      <div className="sticky top-0 min-h-[100svh] overflow-hidden py-14 md:py-20">
        <div className="absolute inset-0 bg-[#07090c]" aria-hidden="true">
          <video
            autoPlay={!prefersReducedMotion}
            loop={!prefersReducedMotion}
            muted
            playsInline
            preload="auto"
            poster={pathwaysScene.media.posterSrc}
            className="h-full w-full object-cover"
            style={{ objectPosition: pathwaysScene.media.objectPosition }}
            aria-hidden="true"
            role="presentation"
          >
            <source src={pathwaysScene.media.videoSrc} type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,9,12,0.9)_0%,rgba(7,9,12,0.64)_48%,rgba(7,9,12,0.86)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,12,0.86)_0%,rgba(7,9,12,0.32)_46%,rgba(7,9,12,0.92)_100%)]" />

        <Container className="relative z-10 flex min-h-[calc(100svh-7rem)] items-center md:min-h-[calc(100svh-10rem)]">
          <RevealGroup className="w-full divide-y divide-white/14 border-y border-white/14">
            {pathways.map((pathway) => (
              <Link
                key={pathway.title}
                href={pathway.href}
                className="group grid gap-6 py-10 transition-colors duration-300 hover:text-white md:grid-cols-[0.12fr_0.34fr_0.54fr] md:items-center md:py-14 lg:py-16"
              >
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.32em] text-sand">
                  {pathway.eyebrow}
                </p>

                <h3 className="max-w-sm font-display text-[2.65rem] leading-[0.92] tracking-[-0.04em] text-ivory md:text-[4rem] lg:text-[4.8rem]">
                  {pathway.title}
                </h3>

                <div className="flex flex-col gap-6 md:items-end md:text-right">
                  <p className="max-w-[34rem] text-[1.05rem] font-semibold leading-8 text-white/82 md:text-[1.34rem] md:leading-10">
                    {pathway.description}
                  </p>
                  <span className="inline-flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.28em] text-white/78 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                    {pathway.linkLabel}
                    <span aria-hidden="true" className="text-base leading-none">
                      ↗
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </RevealGroup>
        </Container>
      </div>
    </section>
  );
}
