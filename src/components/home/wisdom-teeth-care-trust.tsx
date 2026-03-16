import { wisdomTeethCareTrust } from "@/content/home";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EnvironmentalVideoScene } from "@/components/ui/environmental-video-scene";
import { SectionShell } from "@/components/ui/section-shell";

export function WisdomTeethCareTrust() {
  return (
    <SectionShell id="wisdom-teeth-care" tone="light" className="section-divider overflow-hidden py-0">
      <EnvironmentalVideoScene
        videoSrc={wisdomTeethCareTrust.media.videoSrc}
        posterSrc={wisdomTeethCareTrust.media.posterSrc}
        alt={wisdomTeethCareTrust.media.alt}
        objectPosition={wisdomTeethCareTrust.media.objectPosition}
        tone="light"
        className="min-h-[40rem] md:min-h-[44rem]"
        contentClassName="h-full py-20 md:py-24 lg:py-28"
      >
        <Container className="grid h-full gap-10 lg:grid-cols-[0.56fr_0.44fr] lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
                {wisdomTeethCareTrust.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mt-5 max-w-2xl font-display text-[3rem] leading-[0.92] tracking-[-0.045em] text-ink md:text-[4.8rem]">
                {wisdomTeethCareTrust.title}
              </h2>
            </Reveal>

            {wisdomTeethCareTrust.description ? (
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-xl text-ink/76">{wisdomTeethCareTrust.description}</p>
              </Reveal>
            ) : null}

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href={wisdomTeethCareTrust.primaryHref} variant="dark">
                  {wisdomTeethCareTrust.primaryLabel}
                </ButtonLink>
                <ButtonLink href={wisdomTeethCareTrust.secondaryHref} variant="secondary">
                  {wisdomTeethCareTrust.secondaryLabel}
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="hidden justify-self-end lg:block">
            <div className="max-w-[17rem] border-l border-white/12 pl-6 text-white/90">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sand">
                Patient review
              </p>
              <p className="mt-4 font-display text-[2.25rem] leading-tight">
                &ldquo;{wisdomTeethCareTrust.reviewQuote}&rdquo;
              </p>
              <p className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/56">
                {wisdomTeethCareTrust.reviewAttribution}
              </p>
            </div>
          </div>
        </Container>
      </EnvironmentalVideoScene>

      <Container className="py-8 md:py-10">
        <div className="max-w-[18rem] border-l border-bronze/45 pl-5 lg:hidden">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-smoke">
            Patient review
          </p>
          <p className="mt-4 font-display text-[2rem] leading-tight text-ink">
            &ldquo;{wisdomTeethCareTrust.reviewQuote}&rdquo;
          </p>
          <p className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-smoke">
            {wisdomTeethCareTrust.reviewAttribution}
          </p>
        </div>

        {wisdomTeethCareTrust.proof.length || wisdomTeethCareTrust.pillars.length ? (
          <div className="grid gap-12 pt-12 lg:grid-cols-[0.34fr_0.66fr]">
            {wisdomTeethCareTrust.proof.length ? (
              <Reveal>
                <div className="grid gap-px overflow-hidden rounded-[1.8rem] border border-line bg-line sm:grid-cols-2">
                  {wisdomTeethCareTrust.proof.map((item) => (
                    <div key={item.label} className="bg-[#efe5d7] px-5 py-6">
                      <p className="font-display text-[3rem] leading-none tracking-[-0.04em] text-ink md:text-[4rem]">
                        {item.value}
                      </p>
                      <p className="mt-4 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-smoke">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            ) : null}

            {wisdomTeethCareTrust.pillars.length ? (
              <RevealGroup className="grid gap-6 md:grid-cols-3">
                {wisdomTeethCareTrust.pillars.map((pillar) => (
                  <article key={pillar.title} className="border-t border-line pt-5">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-smoke">
                      {pillar.title}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-ink/74">{pillar.body}</p>
                  </article>
                ))}
              </RevealGroup>
            ) : null}
          </div>
        ) : null}
      </Container>
    </SectionShell>
  );
}
