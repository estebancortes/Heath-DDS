import { testimonialsContent } from "@/content/home";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";

type TestimonialsContent = {
  title: string;
  dentistQuotes: Array<{
    quote: string;
    attribution: string;
    location?: string;
  }>;
  patientProof?: {
    quote: string;
    attribution: string;
  };
  verifiedSignals?: string[];
};

export function Testimonials({ content = testimonialsContent }: { content?: TestimonialsContent }) {
  return (
    <SectionShell id="testimonials" tone="dark" className="bg-[#07090c] py-16 md:py-20">
      <Container>
        <Reveal>
          <div className="grid gap-8 border-y border-white/10 py-10 lg:grid-cols-[0.58fr_0.42fr] lg:items-end">
            <div>
              <h2 className="max-w-xl font-display text-[2.8rem] leading-[0.94] tracking-[-0.04em] text-ivory md:text-[4.2rem]">
                {content.title}
              </h2>
            </div>

            {content.verifiedSignals?.length ? (
              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {content.verifiedSignals.map((signal) => (
                  <p
                    key={signal}
                    className="border-t border-white/10 pt-3 text-[0.72rem] font-bold uppercase leading-5 tracking-[0.2em] text-white/62"
                  >
                    {signal}
                  </p>
                ))}
              </div>
            ) : null}
          </div>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-5 lg:grid-cols-3">
          {content.dentistQuotes.map((quote) => (
            <article key={quote.quote} className="flex min-h-[24rem] border border-white/10 p-6 md:p-8">
              <blockquote className="flex h-full flex-col justify-between">
                <p className="font-display text-[1.9rem] leading-[1.04] tracking-[-0.03em] text-white/92 md:text-[2.3rem]">
                  &ldquo;{quote.quote}&rdquo;
                </p>
                <p className="mt-8 text-[0.68rem] font-bold uppercase tracking-[0.28em] text-white/54">
                  {quote.attribution} {quote.location ? `• ${quote.location}` : ""}
                </p>
              </blockquote>
            </article>
          ))}
        </RevealGroup>

        {content.patientProof ? (
          <Reveal delay={0.06}>
            <blockquote className="mt-5 grid gap-6 border border-white/10 p-6 md:grid-cols-[0.32fr_0.68fr] md:p-8 lg:items-end">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.28em] text-sand">
                Patient proof
              </p>
              <div>
                <p className="max-w-4xl font-display text-[2.2rem] leading-[1.02] tracking-[-0.03em] text-white/92 md:text-[3.25rem]">
                  &ldquo;{content.patientProof.quote}&rdquo;
                </p>
                <p className="mt-5 text-[0.68rem] font-bold uppercase tracking-[0.28em] text-white/54">
                  {content.patientProof.attribution}
                </p>
              </div>
            </blockquote>
          </Reveal>
        ) : null}
      </Container>
    </SectionShell>
  );
}
