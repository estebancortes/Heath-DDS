"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { getGsap } from "@/lib/gsap";

function HeroComposition() {
  return (
    <div className="relative mx-auto w-full max-w-[40rem] lg:mr-0">
      <div
        data-hero-layer
        className="absolute -left-10 top-10 z-10 hidden w-56 rounded-[1.5rem] border border-white/10 bg-[rgba(10,12,15,0.68)] p-3 shadow-aura lg:block"
      >
        <div className="relative aspect-[5/4] overflow-hidden rounded-[1.15rem]">
          <Image src="/clinical-study.svg" alt="" fill sizes="14rem" className="object-cover" />
          <div className="soft-vignette" />
        </div>
        <div className="mt-3 px-1">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-white/46">
            Case Review
          </p>
          <p className="mt-2 text-sm leading-6 text-white/68">
            Function, proportion, and sequencing are reviewed together before treatment begins.
          </p>
        </div>
      </div>

      <div
        data-hero-layer
        className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-white/[0.04] p-4 shadow-aura md:p-5"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_32%_18%,rgba(185,150,99,0.24),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.05),transparent_30%,rgba(0,0,0,0.18))]" />
        <div className="grain" />
        <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10">
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/54">
            <span>Private consultation</span>
            <span>Editorial calm</span>
          </div>
          <div className="relative aspect-[4/5]">
            <Image
              src="/editorial-portrait.svg"
              alt="Editorial portrait treatment representing Heath Hendrickson, DDS."
              fill
              priority
              sizes="(min-width: 1024px) 38rem, 100vw"
              className="object-cover"
            />
            <div className="soft-vignette" />
          </div>
        </div>
      </div>

      <div
        data-hero-layer
        className="absolute -bottom-8 left-6 right-6 z-20 rounded-[1.8rem] border border-white/10 bg-[rgba(12,15,19,0.82)] p-5 shadow-aura backdrop-blur-md md:left-10 md:right-10"
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "Clinical posture",
              text: "Doctor-led planning that treats function and aesthetics as one conversation.",
            },
            {
              label: "Experience",
              text: "A slower, more composed consultation rhythm built to remove uncertainty.",
            },
            {
              label: "Outcome",
              text: "Tasteful, durable dentistry that feels resolved instead of overworked.",
            },
          ].map((item) => (
            <div key={item.label} className="border-white/10 sm:border-l sm:pl-4 first:border-l-0 first:pl-0">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/42">
                {item.label}
              </p>
              <p className="mt-3 text-sm leading-6 text-white/68">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        data-hero-layer
        className="absolute -right-4 top-1/3 hidden w-40 rounded-[1.4rem] border border-white/10 bg-[rgba(245,241,235,0.92)] p-4 text-ink shadow-panel lg:block"
      >
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-smoke">Signature</p>
        <p className="mt-2 font-display text-[2.2rem] leading-none">HH</p>
        <p className="mt-3 text-sm leading-6 text-smoke">
          Precision without performance. Clarity without pressure.
        </p>
      </div>
    </div>
  );
}

export function HomeHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const orbitRef = useRef<HTMLDivElement | null>(null);
  const compositionRef = useRef<HTMLDivElement | null>(null);
  const ribbonRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    const orbit = orbitRef.current;
    const composition = compositionRef.current;
    const ribbon = ribbonRef.current;

    if (!section || !copy || !orbit || !composition || !ribbon) return;

    const { gsap } = getGsap();
    const copyChildren = copy.querySelectorAll("[data-hero-copy]");
    const layers = composition.querySelectorAll("[data-hero-layer]");

    if (prefersReducedMotion) {
      gsap.set([copyChildren, layers, orbit, ribbon], { autoAlpha: 1, y: 0, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      intro
        .fromTo(
          copyChildren,
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 1.02, stagger: 0.1 },
        )
        .fromTo(
          layers,
          { autoAlpha: 0, y: 34, scale: 0.97 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 1.15, stagger: 0.12 },
          0.14,
        )
        .fromTo(
          orbit,
          { autoAlpha: 0, scale: 0.9 },
          { autoAlpha: 1, scale: 1, duration: 1.8, ease: "power2.out" },
          0,
        )
        .fromTo(
          ribbon,
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 1.05 },
          0.42,
        );

      // Keep the scroll language calm: layered drift instead of dramatic transforms.
      gsap.to(composition, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(orbit, {
        yPercent: -14,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(ribbon, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top center",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-ink pb-28 pt-28 text-ivory md:pb-36 md:pt-36"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b0f13_0%,#11161c_40%,#0f1114_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_18%,rgba(185,150,99,0.16),transparent_20%),radial-gradient(circle_at_84%_8%,rgba(185,150,99,0.12),transparent_24%)]" />
      <div
        ref={orbitRef}
        className="pointer-events-none absolute -right-20 top-20 h-[20rem] w-[20rem] rounded-full border border-bronze/14 bg-bronze/10 blur-3xl md:h-[28rem] md:w-[28rem]"
      />
      <div className="grain" />

      <Container className="relative">
        <div className="grid gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div ref={copyRef} className="relative z-10 max-w-2xl lg:max-w-[38rem]">
            <p
              data-hero-copy
              className="mb-8 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.34em] text-white/64"
            >
              Heath Hendrickson, DDS
            </p>
            <h1
              data-hero-copy
              className="text-balance font-display text-[3.6rem] leading-[0.92] tracking-[-0.05em] text-white sm:text-[4.7rem] lg:text-[6.5rem]"
            >
              Dentistry designed with a cinematic sense of calm.
            </h1>
            <p
              data-hero-copy
              className="mt-7 max-w-xl text-lg leading-8 text-white/68 md:text-[1.18rem] md:leading-9"
            >
              Heath Hendrickson leads with composure, diagnostic clarity, and tasteful restraint.
              The experience is private-feeling, editorially crafted, and centered on confident
              long-term outcomes rather than rushed treatment.
            </p>

            <div data-hero-copy className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="#cta">Request Consultation</ButtonLink>
              <ButtonLink href="#pathways" variant="secondary" className="border-white/14 text-white">
                Explore Pathways
              </ButtonLink>
            </div>

            <div
              data-hero-copy
              className="mt-14 grid gap-6 border-t border-white/10 pt-8 text-sm text-white/60 sm:grid-cols-[1fr_1fr]"
            >
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-white/42">
                  Philosophy
                </p>
                <p className="mt-3 max-w-xs text-white/72">
                  Function, health, and aesthetics are reviewed as a complete picture, not in
                  separate lanes.
                </p>
              </div>
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-white/42">
                  Atmosphere
                </p>
                <p className="mt-3 max-w-xs text-white/72">
                  The practice language is slower, clearer, and more refined than the category
                  usually allows.
                </p>
              </div>
            </div>
          </div>

          <div ref={compositionRef} className="relative pb-14 md:pb-20">
            <HeroComposition />
          </div>
        </div>

        <div
          ref={ribbonRef}
          className="mt-20 grid gap-px overflow-hidden rounded-[1.9rem] border border-white/10 bg-white/10 md:grid-cols-[1.1fr_0.9fr_0.9fr]"
        >
          {[
            {
              title: "Restorative depth",
              text: "When wear, breakdown, or instability have been deferred too long, the process begins by restoring what matters structurally.",
            },
            {
              title: "Aesthetic restraint",
              text: "Cosmetic decisions are filtered through proportion, character, and what still feels believable on the face.",
            },
            {
              title: "Preventive continuity",
              text: "Ongoing care is framed as a long-term relationship with clearer maintenance and fewer surprises.",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className={index === 0 ? "bg-white/[0.05] px-6 py-6 md:px-8" : "bg-[#10151a] px-6 py-6 md:px-8"}
            >
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sand">
                {item.title}
              </p>
              <p className="mt-3 max-w-md text-sm leading-7 text-white/66">{item.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
