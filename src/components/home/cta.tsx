import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";

export function Cta() {
  return (
    <SectionShell id="cta" tone="dark" className="section-divider pb-14 pt-20 md:pt-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.6rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),rgba(185,150,99,0.08)_44%,rgba(255,255,255,0.03))] px-6 py-8 md:px-10 md:py-12">
            <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,rgba(185,150,99,0.18),transparent_62%)] lg:block" />
            <div className="grain opacity-[0.08]" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-sand">
                  Begin the conversation
                </p>
                <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ivory md:text-5xl lg:text-[4.4rem]">
                  If the care needs to be thoughtful, the first conversation should feel thoughtful too.
                </h2>
                <p className="mt-6 max-w-2xl text-white/68">
                  Reach out to begin a private consultation, ask about signature programs, or learn
                  whether the free dental initiative may be relevant to your situation.
                </p>

                <div className="mt-8 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 sm:grid-cols-3">
                  {["Private consultation", "Structured programs", "Tasteful outcomes"].map((item) => (
                    <div key={item} className="bg-[#12171d] px-4 py-4">
                      <p className="text-sm uppercase tracking-[0.18em] text-white/72">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <ButtonLink href="#hero">Back to Top</ButtonLink>
                <ButtonLink href="#faq" variant="secondary" className="border-white/14 text-white">
                  Review FAQ
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
