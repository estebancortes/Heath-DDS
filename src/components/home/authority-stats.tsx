import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";
import { authorityStats } from "@/content/home";

export function AuthorityStats() {
  const [lead, ...supporting] = authorityStats;

  return (
    <SectionShell className="section-divider py-16 md:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <Reveal>
            <div className="rounded-[2rem] border border-line bg-white/58 p-7 shadow-panel md:p-9">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
                Authority, articulated
              </p>
              <p className="mt-8 font-display text-[4.4rem] leading-none text-ink md:text-[5.6rem]">
                {lead.value}
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.24em] text-smoke">
                {lead.label}
              </p>
              <h2 className="mt-4 max-w-md font-display text-4xl leading-none md:text-[3.6rem]">
                A practice voice built on calm confidence.
              </h2>
              <p className="mt-5 max-w-md">
                {lead.description} The emphasis is on trust, clarity, and a standard of care that
                feels personal rather than transactional.
              </p>
            </div>
          </Reveal>

          <RevealGroup className="grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line md:grid-cols-3">
            {supporting.map((stat, index) => (
              <article
                key={stat.label}
                className={index === 0 ? "bg-bone px-6 py-7 md:px-7" : "bg-ivory px-6 py-7 md:px-7"}
              >
                <p className="font-display text-5xl leading-none text-ink md:text-6xl">{stat.value}</p>
                <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-ink">
                  {stat.label}
                </h3>
                <p className="mt-3 max-w-xs">{stat.description}</p>
              </article>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </SectionShell>
  );
}
