"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { siteNavLinks } from "@/content/site";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

export function SiteHeader({ revealed = true }: { revealed?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.menuOpen = menuOpen ? "true" : "false";
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      delete root.dataset.menuOpen;
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-[opacity,transform] duration-700 md:px-6",
          revealed ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0",
        )}
      >
        <Container className="max-w-[90rem] px-0">
          <div className="flex items-center justify-between">
            <button
              type="button"
              className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-[rgba(8,10,13,0.54)] px-4 py-3 text-white shadow-[0_18px_46px_rgba(8,10,13,0.22)] backdrop-blur-xl transition-colors duration-300 hover:border-white/18"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.28em]">
                {menuOpen ? "Close" : "Menu"}
              </span>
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

            <Link
              href="/"
              aria-label="Heath Hendrickson home"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-[rgba(8,10,13,0.54)] text-ivory shadow-[0_18px_46px_rgba(8,10,13,0.22)] backdrop-blur-xl transition-colors duration-300 hover:border-white/18"
            >
              <span className="font-display text-[1.08rem] tracking-[0.16em]">HH</span>
            </Link>
          </div>
        </Container>
      </header>

      {isMounted
        ? createPortal(
            <div
              className={cn(
                "pointer-events-none fixed inset-0 z-20",
                menuOpen && "pointer-events-auto",
              )}
            >
              <div
                className={cn(
                  "absolute inset-0 bg-[rgba(8,10,13,0.26)] transition-opacity duration-500",
                  menuOpen ? "opacity-100" : "opacity-0",
                )}
                onClick={() => setMenuOpen(false)}
              />

              <aside
                id="site-menu"
                data-lenis-prevent
                className={cn(
                  "absolute inset-y-0 left-0 w-[min(78vw,24rem)] overflow-y-auto border-r border-white/10 bg-ink px-6 pb-10 pt-28 text-ivory shadow-[28px_0_64px_rgba(0,0,0,0.28)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  menuOpen ? "translate-x-0" : "-translate-x-full",
                )}
              >
                <div className="mb-10">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-ivory">
                    <span className="font-display text-[1.08rem] tracking-[0.16em]">HH</span>
                  </div>
                </div>

                <nav className="flex flex-col gap-3">
                  {siteNavLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-[1.35rem] border border-white/10 px-5 py-4 font-display text-[1.65rem] leading-none tracking-[-0.03em] text-ivory/90 transition-colors duration-300 hover:border-white/18 hover:text-white"
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </aside>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
