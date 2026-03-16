import { SiteFooter } from "@/components/chrome/site-footer";
import { SiteHeader } from "@/components/chrome/site-header";
import { ContactPage } from "@/components/contact/contact-page";
import { normalizeContactIntent } from "@/lib/contact-intents";

type ContactRouteProps = {
  searchParams?: {
    intent?: string;
  };
};

export default function ContactRoute({ searchParams }: ContactRouteProps) {
  const intent = normalizeContactIntent(searchParams?.intent);

  return (
    <>
      <SiteHeader />
      <ContactPage intent={intent} />
      <SiteFooter />
    </>
  );
}
