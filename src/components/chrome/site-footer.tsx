import Link from "next/link";
import { navLinks } from "@/content/home";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo-mark";

export function SiteFooter() {
  return (
    <footer className="bg-[#090b0e] pb-12 pt-10 text-ivory">
      <Container>
        <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-8 md:grid-cols-[1.3fr_0.7fr] md:px-8">
          <div>
            <LogoMark className="text-ivory" />
            <p className="mt-6 max-w-xl text-white/62">
              A custom homepage concept shaped around calm authority, premium restraint, and a more
              cinematic interpretation of modern dental care.
            </p>
          </div>

          <div className="grid gap-3 md:justify-self-end md:text-right">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm uppercase tracking-[0.24em] text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-xs uppercase tracking-[0.22em] text-white/40 md:flex-row md:items-center md:justify-between">
          <p>Heath Hendrickson, DDS</p>
          <p>Built with Next.js, Tailwind, Lenis, and GSAP</p>
        </div>
      </Container>
    </footer>
  );
}
