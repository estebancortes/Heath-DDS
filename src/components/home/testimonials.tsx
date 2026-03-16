import { testimonialsContent } from "@/content/home";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";

export function Testimonials() {
  return (
    <SectionShell id="testimonials" tone="dark" className="section-divider">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-sand">
                {testimonialsContent.eyebrow}
              </p>
              <h2 className="mt-6 max-w-xl font-display text-[2.8rem] leading-[0.94] tracking-[-0.04em] text-ivory md:text-[4.2rem]">
                {testimonialsContent.title}
              </h2>
              <p className="mt-6 max-w-sm text-white/62">
                {testimonialsContent.description}
              </p>
            </Reveal>
          </div>

          <RevealGroup className="divide-y divide-white/10 border-y border-white/10">
            {testimonialsContent.dentistQuotes.map((quote) => (
              <article key={quote.quote} className="grid gap-5 py-8 md:grid-cols-[0.2fr_0.8fr]">
                <div>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-sand">
                    {quote.eyebrow}
                  </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-[0.64fr_0.36fr] lg:items-start">
                  <blockquote>
                    <p className="max-w-2xl font-display text-[2rem] leading-[1.04] tracking-[-0.03em] text-white/92 md:text-[3rem]">
                      &ldquo;{quote.quote}&rdquo;
                    </p>
                    <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/50">
                      {quote.attribution} {quote.location ? `• ${quote.location}` : ""}
                    </p>
                  </blockquote>

                  <p className="max-w-md text-white/66">{quote.body}</p>
                </div>
              </article>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.06}>
          <div className="mt-10 grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-[0.2fr_0.52fr_0.28fr]">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sand">
              {testimonialsContent.patientProof.eyebrow}
            </p>

            <blockquote className="border-l border-white/10 pl-6">
              <p className="max-w-xl font-display text-[2rem] leading-[1.05] tracking-[-0.03em] text-white/92 md:text-[3rem]">
                &ldquo;{testimonialsContent.patientProof.quote}&rdquo;
              </p>
              <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/50">
                {testimonialsContent.patientProof.attribution}
              </p>
              <p className="mt-5 max-w-xl text-white/66">{testimonialsContent.patientProof.body}</p>
            </blockquote>

            <div className="grid gap-4">
              {testimonialsContent.verifiedSignals.map((signal) => (
                <div key={signal} className="border-t border-white/10 pt-4">
                  <p className="text-sm leading-7 text-white/66">{signal}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
