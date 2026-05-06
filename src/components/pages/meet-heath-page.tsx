import {
  heathBeliefs,
  heathCoaching,
  heathMissionPreview,
  heathStory,
  meetHeathFinalCta,
  meetHeathPageHero,
} from "@/content/meet-heath";
import { SiteFooter } from "@/components/chrome/site-footer";
import { SiteHeader } from "@/components/chrome/site-header";
import { BlogPreview } from "@/components/meet-heath/blog-preview";
import { ResourceLibrary } from "@/components/meet-heath/resource-library";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { ScrollParallax } from "@/components/motion/scroll-parallax";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";

export function MeetHeathPage() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        <PageHero {...meetHeathPageHero} />

        <SectionShell>
          <Container className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr]">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
                {heathStory.eyebrow}
              </p>
              <h2 className="mt-5 max-w-lg font-display text-[2.8rem] leading-[0.94] tracking-[-0.04em] text-ink md:text-[4.2rem]">
                {heathStory.title}
              </h2>
            </Reveal>

            <div className="space-y-5">
              {heathStory.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={0.08 + index * 0.06}>
                  <p className="max-w-2xl text-base leading-8 text-ink/74">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </SectionShell>

        <SectionShell tone="dark" fadeIn fadeOut className="section-divider">
          <Container className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr]">
            <ScrollParallax distance={30}>
              <Reveal>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-sand">
                  What he believes
                </p>
                <h2 className="mt-5 max-w-lg font-display text-[2.8rem] leading-[0.94] tracking-[-0.04em] text-ivory md:text-[4.2rem]">
                  The work is about more than a procedure.
                </h2>
              </Reveal>
            </ScrollParallax>

            <RevealGroup className="divide-y divide-white/10 border-y border-white/10">
              {heathBeliefs.map((belief) => (
                <p
                  key={belief}
                  className="py-5 font-display text-[1.75rem] leading-[1.04] tracking-[-0.03em] text-white/90 md:text-[2.35rem]"
                >
                  {belief}
                </p>
              ))}
            </RevealGroup>
          </Container>
        </SectionShell>

        <ResourceLibrary />

        <BlogPreview />

        <SectionShell>
          <Container className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-end">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
                {heathCoaching.eyebrow}
              </p>
              <h2 className="mt-5 max-w-lg font-display text-[2.8rem] leading-[0.94] tracking-[-0.04em] text-ink md:text-[4.2rem]">
                {heathCoaching.title}
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="max-w-2xl lg:justify-self-end">
                <p className="text-base leading-8 text-ink/74">{heathCoaching.body}</p>
                <div className="mt-8">
                  <ButtonLink href={heathCoaching.primaryHref} variant="dark">
                    {heathCoaching.primaryLabel}
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </Container>
        </SectionShell>

        <SectionShell tone="sand" className="section-divider overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(167,124,71,0.12),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.24),transparent)]" />
          <Container className="relative grid gap-8 lg:grid-cols-[0.52fr_0.48fr] lg:items-end">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
                {heathMissionPreview.eyebrow}
              </p>
              <h2 className="mt-5 max-w-2xl font-display text-[2.8rem] leading-[0.94] tracking-[-0.04em] text-ink md:text-[4rem]">
                {heathMissionPreview.title}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-ink/74">{heathMissionPreview.body}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex flex-col gap-4 lg:justify-self-end">
                <ButtonLink href={heathMissionPreview.primaryHref} variant="dark">
                  {heathMissionPreview.primaryLabel}
                </ButtonLink>
                <ButtonLink href={heathMissionPreview.secondaryHref} variant="secondary">
                  {heathMissionPreview.secondaryLabel}
                </ButtonLink>
              </div>
            </Reveal>
          </Container>
        </SectionShell>

        <PageCta {...meetHeathFinalCta} />
      </main>
      <SiteFooter />
    </>
  );
}
