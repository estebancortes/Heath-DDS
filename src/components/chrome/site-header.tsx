"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/content/home";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo-mark";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
        <Container className="max-w-[90rem] px-0">
          <div
            className={cn(
              "flex items-center justify-between rounded-full border border-white/10 bg-[rgba(8,10,13,0.54)] px-4 py-3 text-ivory backdrop-blur-xl transition-all duration-300 md:px-6",
              isScrolled && "border-white/14 bg-[rgba(8,10,13,0.76)] shadow-[0_20px_52px_rgba(8,10,13,0.26)]",
            )}
          >
            <Link href="/" aria-label="Heath Hendrickson home">
              <LogoMark className="text-ivory" />
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                  <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-bronze transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              ))}
            </nav>

            <div className="hidden md:block">
              <ButtonLink
                href="/contact?intent=training"
                className="px-5 py-2.5 text-[0.66rem] shadow-[0_16px_40px_rgba(244,239,231,0.12)]"
              >
                Apply for Training
              </ButtonLink>
            </div>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-white md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 block h-px w-full bg-current transition-transform duration-300",
                    menuOpen && "translate-y-[7px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-[7px] block h-px w-full bg-current transition-opacity duration-300",
                    menuOpen && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-[14px] block h-px w-full bg-current transition-transform duration-300",
                    menuOpen && "-translate-y-[7px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </Container>
      </header>

      <div
        id="mobile-menu"
        data-lenis-prevent
        className={cn(
          "fixed inset-0 z-40 bg-[rgba(8,10,13,0.94)] px-6 pb-10 pt-28 text-ivory transition-all duration-300 md:hidden",
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav className="mx-auto flex max-w-sm flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-[1.5rem] border border-white/10 px-5 py-4 font-display text-[1.75rem] leading-none shadow-[0_16px_44px_rgba(0,0,0,0.18)]"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <ButtonLink
            href="/contact?intent=training"
            className="mt-4 justify-center"
            onClick={() => setMenuOpen(false)}
          >
            Apply for Training
          </ButtonLink>
        </nav>
      </div>
    </>
  );
}
