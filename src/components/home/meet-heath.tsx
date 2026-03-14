import { ParallaxLayer } from "@/components/motion/parallax-layer";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionShell } from "@/components/ui/section-shell";

export function MeetHeath() {
  return (
    <SectionShell id="meet-heath" tone="light" className="section-divider">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="order-2 lg:order-1">
            <Reveal>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
                Meet Heath
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[0.97] md:text-5xl lg:text-[4.2rem]">
                A doctor’s eye for detail, with a process designed to make every decision feel clear.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl">
                Heath Hendrickson, DDS approaches dentistry with composure, diagnostic discipline,
                and aesthetic restraint. The emphasis is not on speed or volume. It is on
                understanding the case, lowering uncertainty, and delivering work that feels
                resolved and lasting.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
                <div className="rounded-[1.8rem] border border-line bg-white/72 px-5 py-6 shadow-panel">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-smoke">
                    Practice posture
                  </p>
                  <p className="mt-5 font-display text-[2rem] leading-tight text-ink">
                    “Slowing the process down often improves the outcome.”
                  </p>
                </div>

                <div className="grid gap-px overflow-hidden rounded-[1.8rem] border border-line bg-line">
                  {[
                    "Doctor-led consultations instead of fragmented handoffs.",
                    "Aesthetic decisions filtered through proportion and restraint.",
                    "Treatment sequencing that gives patients a stable next step.",
                  ].map((item) => (
                    <div key={item} className="bg-ivory px-5 py-5">
                      <p className="text-sm leading-7 text-ink/76">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="order-1 relative lg:order-2">
            <ParallaxLayer distance={34}>
              <MediaFrame
                src="/editorial-portrait.svg"
                alt="Portrait artwork representing Heath Hendrickson, DDS."
                label="Doctor profile"
                caption="A composed, high-touch experience with the discipline of a clinical review."
                aspect="portrait"
                tone="light"
                className="mx-auto max-w-[34rem]"
              />
            </ParallaxLayer>
            <div className="absolute -bottom-8 left-6 hidden max-w-sm rounded-[1.6rem] border border-line bg-white/84 p-5 shadow-panel lg:block">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-smoke">
                Practice note
              </p>
              <p className="mt-3 text-sm leading-7 text-ink/72">
                Patients are guided through the why behind each recommendation, not simply the next
                item on a schedule.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
