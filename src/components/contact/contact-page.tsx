import Link from "next/link";
import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/ui/container";
import { contactIntentCopy, contactIntentOrder, type ContactIntent } from "@/lib/contact-intents";

type ContactPageProps = {
  intent: ContactIntent;
};

export function ContactPage({ intent }: ContactPageProps) {
  const copy = contactIntentCopy[intent];

  return (
    <main className="overflow-x-clip bg-hero-light-field pb-16 pt-32 md:pb-24 md:pt-36">
      <Container>
        <div className="grid gap-10 border-y border-line py-10 md:py-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-14">
          <div className="lg:pr-8">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-smoke">
              Contact
            </p>

            <h1 className="mt-5 max-w-xl font-display text-[3.1rem] leading-[0.92] tracking-[-0.045em] text-ink md:text-[5rem]">
              {copy.title}
            </h1>

            <p className="mt-6 max-w-lg text-ink/72">{copy.description}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {contactIntentOrder.map((item) => {
                const itemCopy = contactIntentCopy[item];
                const isActive = item === intent;

                return (
                  <Link
                    key={item}
                    href={`/contact?intent=${item}`}
                    replace
                    scroll={false}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "rounded-full border border-ink bg-ink px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-ivory"
                        : "rounded-full border border-line px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-ink/72 transition-colors duration-300 hover:border-bronze/60 hover:text-ink"
                    }
                  >
                    {itemCopy.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-10 grid gap-5 border-t border-line pt-8">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-smoke">
                What to include
              </p>
              <div className="grid gap-4">
                {copy.checklist.map((item) => (
                  <p key={item} className="border-t border-line pt-4 text-sm leading-7 text-ink/72">
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[#07090c] px-6 py-6 text-ivory shadow-[0_28px_84px_rgba(8,10,13,0.2)] md:px-8 md:py-8">
            <div className="border-b border-white/10 pb-6">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-sand">
                {copy.label}
              </p>
              <p className="mt-4 max-w-xl font-display text-[2rem] leading-[1] tracking-[-0.03em] text-white md:text-[2.6rem]">
                Tell us what you need.
              </p>
            </div>

            <div className="pt-6">
              <ContactForm key={intent} intent={intent} />
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
