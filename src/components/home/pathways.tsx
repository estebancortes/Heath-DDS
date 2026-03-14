import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import { pathways } from "@/content/home";

export function Pathways() {
  const [featured, ...secondary] = pathways;

  return (
    <SectionShell id="pathways" tone="dark" className="section-divider">
      <div className="absolute inset-0 bg-soft-grid bg-[size:62px_62px] opacity-[0.08]" />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Three Pathways"
            title="Three clear ways to begin, shaped around what patients need most."
            description="Whether the priority is restoring strength, refining aesthetics, or protecting long-term health, each pathway creates a clearer first step and a calmer way into treatment."
            tone="dark"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="h-full">
            <article className="panel-hover panel-shine relative flex h-full flex-col overflow-hidden rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-7 md:p-9">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(185,150,99,0.18),transparent_36%)]" />
              <div className="relative flex h-full flex-col">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-sand">
                  {featured.number}
                </p>
                <h3 className="mt-10 max-w-lg font-display text-4xl leading-[0.96] text-ivory md:text-[4rem]">
                  {featured.title}
                </h3>
                <p className="mt-6 max-w-xl text-white/66">{featured.description}</p>
                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {featured.details.map((detail) => (
                    <div
                      key={detail}
                      className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] px-4 py-4"
                    >
                      <p className="text-sm leading-6 text-white/74">{detail}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-10 border-t border-white/10 pt-6">
                  <p className="max-w-md text-sm leading-7 text-white/56">
                    The first step is not to rush treatment. It is to understand the case, define
                    priorities, and shape a plan that feels stable from the start.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          <RevealGroup className="grid gap-6">
            {secondary.map((pathway, index) => (
              <article
                key={pathway.title}
                className="panel-hover panel-shine relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 md:p-7"
              >
                <div
                  className={index === 0
                    ? "absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-bronze to-transparent"
                    : "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bronze/70 to-transparent"}
                />
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sand">
                  {pathway.number}
                </p>
                <h3 className="mt-7 max-w-sm font-display text-3xl leading-tight text-ivory md:text-[2.4rem]">
                  {pathway.title}
                </h3>
                <p className="mt-5 max-w-md text-white/66">{pathway.description}</p>

                <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
                  {pathway.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3 text-sm leading-6 text-white/72">
                      <span aria-hidden="true" className="mt-1 text-bronze">
                        /
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </SectionShell>
  );
}
