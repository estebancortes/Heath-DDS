import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { EnvironmentalVideoScene } from "@/components/ui/environmental-video-scene";
import { Reveal } from "@/components/motion/reveal";
import { SectionShell } from "@/components/ui/section-shell";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  asideLabel?: string;
  asideText?: string;
  media?: {
    videoSrc: string;
    posterSrc?: string;
    alt?: string;
    objectPosition?: string;
  };
  tone?: "dark" | "light";
};

export function PageHero({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  asideLabel,
  asideText,
  media,
  tone = "dark",
}: PageHeroProps) {
  const content = (
    <Container className="grid h-full gap-10 lg:grid-cols-[0.62fr_0.38fr] lg:items-end">
      <div className="max-w-3xl">
        <Reveal>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-sand">
            {eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <h1
            className={`mt-5 font-display text-[3.25rem] leading-[0.9] tracking-[-0.05em] md:text-[5rem] lg:text-[6rem] ${
              tone === "dark" ? "text-ivory" : "text-ink"
            }`}
          >
            {title}
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className={`mt-6 max-w-2xl text-base leading-8 ${tone === "dark" ? "text-white/70" : "text-ink/72"}`}>
            {description}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={primaryHref} variant={tone === "dark" ? "primary" : "dark"}>
              {primaryLabel}
            </ButtonLink>
            {secondaryLabel && secondaryHref ? (
              <ButtonLink href={secondaryHref} variant={tone === "dark" ? "secondary" : "secondary"}>
                {secondaryLabel}
              </ButtonLink>
            ) : null}
          </div>
        </Reveal>
      </div>

      {asideLabel && asideText ? (
        <Reveal delay={0.1}>
          <div className={`max-w-[18rem] border-l pl-6 lg:justify-self-end ${tone === "dark" ? "border-white/12 text-white/88" : "border-black/10 text-ink"}`}>
            <p className={`text-[0.62rem] font-semibold uppercase tracking-[0.3em] ${tone === "dark" ? "text-sand" : "text-smoke"}`}>
              {asideLabel}
            </p>
            <p className="mt-4 font-display text-[2rem] leading-[1.02] tracking-[-0.03em] md:text-[2.5rem]">
              {asideText}
            </p>
          </div>
        </Reveal>
      ) : null}
    </Container>
  );

  if (media) {
    return (
      <SectionShell tone={tone} className="overflow-hidden py-0">
        <EnvironmentalVideoScene
          videoSrc={media.videoSrc}
          posterSrc={media.posterSrc}
          alt={media.alt}
          objectPosition={media.objectPosition}
          tone={tone}
          className="min-h-[42rem] md:min-h-[48rem]"
          contentClassName="h-full py-28 md:py-32 lg:py-36"
        >
          {content}
        </EnvironmentalVideoScene>
      </SectionShell>
    );
  }

  return (
    <SectionShell tone={tone} className="overflow-hidden pb-20 pt-28 md:pb-24 md:pt-32">
      <div
        className={`absolute inset-0 ${
          tone === "dark"
            ? "bg-[radial-gradient(circle_at_top_right,rgba(167,124,71,0.12),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent)]"
            : "bg-[radial-gradient(circle_at_top_left,rgba(167,124,71,0.16),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.55),transparent)]"
        }`}
      />
      <div className="relative">{content}</div>
    </SectionShell>
  );
}
