"use client";

import { SiteFooter } from "@/components/chrome/site-footer";
import { SiteHeader } from "@/components/chrome/site-header";
import { AuthorityStats } from "@/components/home/authority-stats";
import { Cta } from "@/components/home/cta";
import { HomeHero } from "@/components/home/home-hero";
import { MeetHeath } from "@/components/home/meet-heath";
import { Pathways } from "@/components/home/pathways";
import { Testimonials } from "@/components/home/testimonials";
import { useHomeIntro } from "@/providers/home-intro-provider";

export function HomePage() {
  const { introReady } = useHomeIntro();

  return (
    <>
      <SiteHeader revealed={introReady} />
      <main className="overflow-x-clip">
        <HomeHero introReady={introReady} />
        <AuthorityStats />
        <MeetHeath />
        <Pathways />
        <Testimonials />
        <Cta />
      </main>
      <SiteFooter />
    </>
  );
}
