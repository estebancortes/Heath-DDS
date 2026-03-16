import { freeDentalProgram } from "@/content/home";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";

export function FreeDentalProgram() {
  return (
    <SectionShell id="free-dental" tone="sand" className="section-divider overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(167,124,71,0.12),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.24),transparent)]" />

      <Container className="relative">
        <div className="grid gap-10 border-b border-black/10 pb-12 lg:grid-cols-[0.48fr_0.52fr] lg:items-end">
          <div>
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
                {freeDentalProgram.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[0.97] md:text-5xl lg:text-[4rem]">
                {freeDentalProgram.title}
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl">{freeDentalProgram.description}</p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-8">
                <ButtonLink href={freeDentalProgram.primaryHref} variant="dark">
                  {freeDentalProgram.primaryLabel}
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <p className="max-w-xl border-l border-black/10 pl-6 font-display text-[2rem] leading-[1.04] tracking-[-0.03em] text-ink md:text-[2.8rem] lg:justify-self-end">
              Care for people who might otherwise go without it.
            </p>
          </Reveal>
        </div>

        {freeDentalProgram.pillars.length ? (
          <RevealGroup className="grid gap-8 pt-12 md:grid-cols-3">
            {freeDentalProgram.pillars.map((pillar) => (
              <article key={pillar.title} className="border-t border-black/10 pt-5">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-smoke">
                  {pillar.title}
                </p>
                <p className="mt-4 max-w-md text-sm leading-7 text-ink/74">{pillar.body}</p>
              </article>
            ))}
          </RevealGroup>
        ) : null}
      </Container>
    </SectionShell>
  );
}
