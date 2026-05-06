import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";

type PageCtaProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function PageCta({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: PageCtaProps) {
  return (
    <SectionShell tone="dark" className="section-divider pb-14 pt-20 md:pt-24">
      <Container>
        <Reveal>
          <div className="grid gap-8 border-y border-white/10 py-12 lg:grid-cols-[0.58fr_0.42fr] lg:items-end">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-sand">
                {eyebrow}
              </p>
              <h2 className="mt-6 max-w-3xl font-display text-[2.8rem] leading-[0.94] tracking-[-0.04em] text-ivory md:text-[4.4rem]">
                {title}
              </h2>
              <p className="mt-6 max-w-xl text-white/66">{description}</p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
              {secondaryLabel && secondaryHref ? (
                <ButtonLink
                  href={secondaryHref}
                  variant="secondary"
                  className="border-white/14 text-white"
                >
                  {secondaryLabel}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
