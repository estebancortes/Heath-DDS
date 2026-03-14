import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { programs } from "@/content/home";

const mediaByIndex = ["/clinical-study.svg", "/editorial-portrait.svg", "/community-care.svg"];

export function Programs() {
  return (
    <SectionShell id="programs" tone="dark" className="section-divider">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading
                eyebrow="Programs"
                title="Signature programs for patients who want the process to feel more considered."
                description="These programs organize treatment into clearer journeys, so patients can understand the purpose, sequence, and tone of care before they commit."
                tone="dark"
              />
            </Reveal>
          </div>

          <RevealGroup className="space-y-8">
            {programs.map((program, index) => (
              <article
                key={program.name}
                className="grid gap-6 rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.03))] p-5 md:p-7 lg:grid-cols-[0.62fr_1fr]"
              >
                <MediaFrame
                  src={mediaByIndex[index]}
                  alt=""
                  label={`Program 0${index + 1}`}
                  caption={index === 0
                    ? "Cosmetic planning expressed through proportion and restraint."
                    : index === 1
                      ? "Restorative planning centered on structure and confidence."
                      : "Preventive continuity designed to feel personal and consistent."}
                  aspect={index === 1 ? "portrait" : "landscape"}
                  className="h-full"
                />

                <div className="flex flex-col justify-between py-2">
                  <div>
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sand">
                      Signature Program {index + 1}
                    </p>
                    <h3 className="mt-5 max-w-xl font-display text-3xl leading-tight text-ivory md:text-[3rem]">
                      {program.name}
                    </h3>
                    <p className="mt-5 max-w-2xl text-white/66">{program.summary}</p>
                  </div>

                  <div className="mt-8 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 sm:grid-cols-3">
                    {program.features.map((feature) => (
                      <div key={feature} className="bg-[#12171d] px-4 py-5">
                        <p className="text-sm leading-6 text-white/74">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </SectionShell>
  );
}
