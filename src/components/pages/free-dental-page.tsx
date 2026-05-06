import { freeDentalFinalCta, freeDentalHero, freeDentalSections } from "@/content/free-dental";
import { SiteFooter } from "@/components/chrome/site-footer";
import { SiteHeader } from "@/components/chrome/site-header";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";

export function FreeDentalPage() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        <PageHero {...freeDentalHero} tone="light" />

        <SectionShell className="section-divider">
          <Container>
            <RevealGroup className="grid gap-8 md:grid-cols-2">
              {freeDentalSections.map((section) => (
                <article key={section.title} className="border-t border-line pt-6">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-smoke">
                    {section.eyebrow}
                  </p>
                  <h2 className="mt-4 max-w-xl font-display text-[2.2rem] leading-[0.98] tracking-[-0.03em] text-ink md:text-[3rem]">
                    {section.title}
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-8 text-ink/74">{section.body}</p>
                </article>
              ))}
            </RevealGroup>
          </Container>
        </SectionShell>

        <SectionShell tone="dark" fadeIn fadeOut className="section-divider">
          <Container className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr]">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-sand">
                Why it stays visible
              </p>
              <h2 className="mt-5 max-w-lg font-display text-[2.8rem] leading-[0.94] tracking-[-0.04em] text-ivory md:text-[4.2rem]">
                Service stays visible because it is part of what Heath is building.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="max-w-2xl text-base leading-8 text-white/70">
                Heath does not want a platform that only speaks to ambition and production. Free dental care
                stays visible because it shows what the work is for, who it can serve, and what kind of life
                the platform is supposed to support.
              </p>
            </Reveal>
          </Container>
        </SectionShell>

        <PageCta {...freeDentalFinalCta} />
      </main>
      <SiteFooter />
    </>
  );
}
