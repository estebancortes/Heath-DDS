import Link from "next/link";
import { siteFooterContent, siteNavLinks } from "@/content/site";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo-mark";

export function SiteFooter() {
  return (
    <footer className="bg-ink pb-12 pt-10 text-ivory">
      <Container>
        <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-8 md:grid-cols-[1.1fr_0.9fr] md:px-8">
          <div>
            <LogoMark className="text-ivory" />
            <p className="mt-6 max-w-xl text-white/62">
              {siteFooterContent.description}
            </p>
          </div>

          <div className="grid gap-3 md:justify-self-end md:text-right">
            {siteNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.72rem] uppercase tracking-[0.24em] text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-[0.68rem] uppercase tracking-[0.22em] text-white/40 md:flex-row md:items-center md:justify-between">
          <p>Heath Hendrickson, DDS</p>
          <p>{siteFooterContent.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
