import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionShell } from "@/components/ui/section-shell";
import { testimonials } from "@/content/home";

export function Testimonials() {
  const [featured, ...secondary] = testimonials;

  return (
    <SectionShell id="testimonials" tone="dark" className="section-divider">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-sand">
                Testimonials
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[0.97] text-ivory md:text-5xl lg:text-[4rem]">
                The result matters, but patients often remember the calm of the process even more.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-10">
                <MediaFrame
                  src="/clinical-study.svg"
                  alt=""
                  label="Patient reflection"
                  caption="Patients describe the experience as organized, honest, and unexpectedly reassuring."
                  aspect="landscape"
                />
              </div>
            </Reveal>
          </div>

          <RevealGroup className="grid gap-6">
            <article className="rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-7 md:p-10">
              <p className="font-display text-[4.5rem] leading-none text-bronze">“</p>
              <p className="mt-2 max-w-2xl font-display text-[2rem] leading-tight text-white/86 md:text-[2.7rem]">
                {featured.quote}
              </p>
              <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-5">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white">
                  {featured.name}
                </p>
                <p className="text-sm uppercase tracking-[0.18em] text-white/44">
                  {featured.context}
                </p>
              </div>
            </article>

            <div className="grid gap-px overflow-hidden rounded-[1.9rem] border border-white/10 bg-white/10">
              {secondary.map((item) => (
                <article key={item.quote} className="bg-[#12171d] px-6 py-6">
                  <p className="max-w-2xl text-base leading-8 text-white/72">{item.quote}</p>
                  <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                      {item.name}
                    </p>
                    <p className="text-sm uppercase tracking-[0.18em] text-white/44">
                      {item.context}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </RevealGroup>
        </div>
      </Container>
    </SectionShell>
  );
}
