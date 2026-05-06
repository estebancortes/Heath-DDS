"use client";

import { useState } from "react";
import {
  resourceCategories,
  resources,
  resourcesIntro,
  type Resource,
} from "@/content/resources";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";
import { cn } from "@/lib/utils";

type ResourceCategory = Resource["category"];

const categoryLabels: Record<ResourceCategory, string> = {
  book: "Book",
  podcast: "Podcast",
  health: "Health & Habits",
};

export function ResourceLibrary() {
  const [activeCategory, setActiveCategory] = useState<ResourceCategory | null>(null);

  const filteredResources = activeCategory
    ? resources.filter((resource) => resource.category === activeCategory)
    : resources;

  return (
    <SectionShell id="resources">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:items-end">
          <Reveal>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
              {resourcesIntro.eyebrow}
            </p>
            <h2 className="mt-5 max-w-xl font-display text-[2.8rem] leading-[0.94] tracking-[-0.04em] text-ink md:text-[4.2rem]">
              {resourcesIntro.title}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="max-w-2xl lg:justify-self-end">
              <p className="text-base leading-8 text-ink/74">{resourcesIntro.description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveCategory(null)}
                  className={cn(
                    "rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-300",
                    activeCategory === null
                      ? "bg-ink text-ivory"
                      : "border border-line text-ink hover:border-bronze/60",
                  )}
                >
                  All
                </button>
                {resourceCategories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    className={cn(
                      "rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-300",
                      activeCategory === category.id
                        ? "bg-ink text-ivory"
                        : "border border-line text-ink hover:border-bronze/60",
                    )}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {filteredResources.map((resource, index) => (
            <Reveal key={`${resource.category}-${resource.title}`} delay={(index % 2) * 0.06}>
              <article className="h-full border border-line p-6 md:p-8">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-smoke">
                  {categoryLabels[resource.category]}
                </p>
                <h3 className="mt-4 max-w-xl font-display text-[2.1rem] leading-[0.98] tracking-[-0.035em] text-ink md:text-[2.65rem]">
                  {resource.title}
                </h3>
                {resource.author ? (
                  <p className="mt-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-smoke">
                    {resource.author}
                  </p>
                ) : null}
                <p className="mt-5 max-w-xl text-sm leading-7 text-ink/70">{resource.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
