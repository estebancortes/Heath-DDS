import Link from "next/link";
import { pathways } from "@/content/home";
import { RevealGroup } from "@/components/motion/reveal-group";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";

export function Pathways() {
  return (
    <SectionShell id="pathways" tone="dark" className="section-divider py-10 md:py-12">
      <Container>
        <RevealGroup className="divide-y divide-white/10 border-y border-white/10">
          {pathways.map((pathway) => (
            <Link
              key={pathway.title}
              href={pathway.href}
              className="group grid gap-5 py-6 transition-colors duration-300 hover:text-white md:grid-cols-[0.12fr_0.4fr_0.48fr] md:items-start"
            >
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-sand">
                {pathway.eyebrow}
              </p>

              <h3 className="max-w-sm font-display text-[2rem] leading-[0.96] text-ivory md:text-[2.8rem]">
                {pathway.title}
              </h3>

              <div className="flex flex-col gap-4 md:items-end md:text-right">
                <p className="max-w-md text-sm leading-7 text-white/64">{pathway.description}</p>
                <span className="inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                  {pathway.linkLabel}
                  <span aria-hidden="true" className="text-base leading-none">
                    ↗
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </RevealGroup>
      </Container>
    </SectionShell>
  );
}
