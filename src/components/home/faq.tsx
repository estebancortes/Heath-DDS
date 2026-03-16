"use client";

import { useState } from "react";
import { faqIntro, faqItems } from "@/content/home";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";
import { cn } from "@/lib/utils";

export function Faq() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <SectionShell id="faq" className="section-divider">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.34fr_0.66fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
                {faqIntro.eyebrow}
              </p>
              <h2 className="mt-4 max-w-sm font-display text-4xl leading-[0.97] md:text-5xl lg:text-[4rem]">
                {faqIntro.title}
              </h2>
              <p className="mt-6 max-w-sm">{faqIntro.description}</p>
            </Reveal>
          </div>

          <div className="border-y border-line">
            {faqItems.map((item, index) => {
              const isOpen = activeIndex === index;

              return (
                <article
                  key={item.question}
                  className={cn(
                    "overflow-hidden border-b border-line last:border-b-0 transition-colors duration-300",
                    isOpen && "bg-bone/28",
                  )}
                >
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-6 px-0 py-6 text-left md:py-7"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIndex(isOpen ? -1 : index)}
                  >
                    <div className="flex items-start gap-4 pr-6">
                      <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-smoke">
                        {item.eyebrow}
                      </span>
                      <span className="font-display text-[1.8rem] leading-tight text-ink md:text-[2.2rem]">
                        {item.question}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-lg text-ink transition-all duration-300",
                        isOpen && "rotate-45 bg-ink text-ivory",
                      )}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl border-t border-line pb-6 pt-5 pr-12 text-ink/74 md:pb-7">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
