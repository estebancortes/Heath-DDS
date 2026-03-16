import { meetHeathContent } from "@/content/home";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EnvironmentalVideoScene } from "@/components/ui/environmental-video-scene";
import { SectionShell } from "@/components/ui/section-shell";

export function MeetHeath() {
  return (
    <SectionShell id="about-heath" tone="light" className="section-divider overflow-hidden py-0">
      <EnvironmentalVideoScene
        videoSrc={meetHeathContent.media.videoSrc}
        posterSrc={meetHeathContent.media.posterSrc}
        alt={meetHeathContent.media.alt}
        objectPosition={meetHeathContent.media.objectPosition}
        tone="light"
        className="min-h-[42rem] md:min-h-[46rem]"
        contentClassName="h-full py-20 md:py-24 lg:py-28"
      >
        <Container className="grid h-full gap-10 lg:grid-cols-[0.58fr_0.42fr] lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
                {meetHeathContent.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mt-5 max-w-3xl font-display text-[3rem] leading-[0.92] tracking-[-0.045em] text-ink md:text-[5rem]">
                {meetHeathContent.title}
              </h2>
            </Reveal>

            {meetHeathContent.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={0.12 + index * 0.06}>
                <p className={index === 0 ? "mt-6 max-w-xl text-ink/76" : "mt-4 max-w-xl text-ink/76"}>
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href={meetHeathContent.primaryHref} variant="dark">
                  {meetHeathContent.primaryLabel}
                </ButtonLink>
                <ButtonLink href={meetHeathContent.secondaryHref} variant="secondary">
                  {meetHeathContent.secondaryLabel}
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="hidden justify-self-end lg:block">
            <div className="max-w-[17rem] border-l border-white/12 pl-6 text-white/88">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sand">
                Core idea
              </p>
              <p className="mt-4 font-display text-[2.6rem] leading-[0.95] tracking-[-0.04em]">
                {meetHeathContent.quote}
              </p>
            </div>
          </div>
        </Container>
      </EnvironmentalVideoScene>

      <Container className="py-8 md:py-10">
        <div className="max-w-[18rem] border-l border-bronze/45 pl-5 lg:hidden">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-smoke">
            Core idea
          </p>
          <p className="mt-4 font-display text-[2.15rem] leading-tight text-ink">
            {meetHeathContent.quote}
          </p>
        </div>

        <RevealGroup className="grid gap-8 pt-12 md:grid-cols-3">
          {meetHeathContent.highlights.map((item) => (
            <article key={item.title} className="border-t border-line pt-5">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-smoke">
                {item.title}
              </p>
              <p className="mt-5 max-w-md text-sm leading-7 text-ink/76">{item.body}</p>
            </article>
          ))}
        </RevealGroup>
      </Container>
    </SectionShell>
  );
}
