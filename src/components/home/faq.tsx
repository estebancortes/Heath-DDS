"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";
import { faqs } from "@/content/home";
import { cn } from "@/lib/utils";

export function Faq() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <SectionShell id="faq" className="section-divider">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
                FAQ
              </p>
              <h2 className="mt-4 max-w-xl font-display text-4xl leading-[0.97] md:text-5xl lg:text-[4rem]">
                Clear answers for the questions patients ask before they trust the process.
              </h2>
              <p className="mt-6 max-w-md">
                The goal is clarity without pressure. The more complex the treatment conversation,
                the more important it is for the answers to feel direct and understandable.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-4">
            {faqs.map((item, index) => {
              const isOpen = activeIndex === index;

              return (
                <Reveal key={item.question} delay={index * 0.05}>
                  <article className="overflow-hidden rounded-[1.85rem] border border-line bg-white/60 shadow-[0_12px_36px_rgba(15,17,20,0.04)]">
                    <button
                      type="button"
                      className="flex w-full items-start justify-between gap-6 px-6 py-5 text-left md:px-7 md:py-6"
                      aria-expanded={isOpen}
                      onClick={() => setActiveIndex(isOpen ? -1 : index)}
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-smoke">
                          0{index + 1}
                        </span>
                        <span className="font-display text-2xl leading-tight text-ink md:text-[2rem]">
                          {item.question}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-xl text-ink transition-all duration-300",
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
                        <p className="border-t border-line px-6 pb-6 pt-5 md:px-7">{item.answer}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
