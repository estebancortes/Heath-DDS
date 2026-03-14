import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionShell } from "@/components/ui/section-shell";

export function FreeDentalProgram() {
  return (
    <SectionShell tone="sand" className="section-divider overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(185,150,99,0.12),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.22),transparent)]" />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
                Free Dental Program
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[0.97] md:text-5xl lg:text-[4rem]">
                Essential care, offered with dignity when timing and circumstance create real need.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl">
                This program is reserved for moments when necessary treatment cannot wait. The goal
                is to create access with privacy, structure, and compassion while keeping the
                process clear and respectful for every patient involved.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href="#cta" variant="dark">
                  Ask About Eligibility
                </ButtonLink>
                <ButtonLink href="#faq" variant="secondary">
                  Read Common Questions
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-5">
            <Reveal>
              <MediaFrame
                src="/community-care.svg"
                alt=""
                label="Community care"
                caption="Essential access framed with dignity, structure, and privacy."
                aspect="landscape"
                tone="light"
              />
            </Reveal>

            <RevealGroup className="grid gap-px overflow-hidden rounded-[1.85rem] border border-black/8 bg-black/8">
              {[
                "Limited access windows are reserved for moments when essential treatment cannot wait.",
                "Requests are reviewed thoughtfully so the process stays private, clear, and respectful.",
                "The emphasis is on immediate stability and a safe next step, not on creating dependency.",
              ].map((item, index) => (
                <div key={item} className="bg-white/70 px-6 py-5">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-smoke">
                    0{index + 1}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-ink/76">{item}</p>
                </div>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
