import { SiteFooter } from "@/components/chrome/site-footer";
import { SiteHeader } from "@/components/chrome/site-header";
import { AuthorityStats } from "@/components/home/authority-stats";
import { Cta } from "@/components/home/cta";
import { Faq } from "@/components/home/faq";
import { FreeDentalProgram } from "@/components/home/free-dental-program";
import { HomeHero } from "@/components/home/home-hero";
import { HomeLoader } from "@/components/home/home-loader";
import { MeetHeath } from "@/components/home/meet-heath";
import { Pathways } from "@/components/home/pathways";
import { Programs } from "@/components/home/programs";
import { Testimonials } from "@/components/home/testimonials";
import { WisdomTeethCareTrust } from "@/components/home/wisdom-teeth-care-trust";

export function HomePage() {
  return (
    <>
      <HomeLoader />
      <SiteHeader />
      <main className="overflow-x-clip">
        <HomeHero />
        <AuthorityStats />
        <Pathways />
        <MeetHeath />
        <Programs />
        <Testimonials />
        <WisdomTeethCareTrust />
        <FreeDentalProgram />
        <Faq />
        <Cta />
      </main>
      <SiteFooter />
    </>
  );
}
