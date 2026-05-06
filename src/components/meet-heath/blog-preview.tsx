import Link from "next/link";
import { blogIntro, blogPosts } from "@/content/blog";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionShell } from "@/components/ui/section-shell";

function formatDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function BlogPreview() {
  return (
    <SectionShell id="blog" tone="dark" fadeIn fadeOut className="section-divider">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:items-end">
          <Reveal>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-sand">
              {blogIntro.eyebrow}
            </p>
            <h2 className="mt-5 max-w-xl font-display text-[2.8rem] leading-[0.94] tracking-[-0.04em] text-ivory md:text-[4.2rem]">
              {blogIntro.title}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="max-w-2xl text-base leading-8 text-white/70 lg:justify-self-end">
              {blogIntro.description}
            </p>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid gap-7 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="border-t border-white/10 pt-6">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-sand">
                {post.category} · {formatDate(post.date)} · {post.readTime}
              </p>
              <h3 className="mt-5 font-display text-[2rem] leading-[1] tracking-[-0.03em] text-white/94 md:text-[2.45rem]">
                {post.title}
              </h3>
              <p className="mt-5 text-sm leading-7 text-white/66">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-6 inline-flex text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-white/72 transition-colors duration-300 hover:text-white"
              >
                Read more
              </Link>
            </article>
          ))}
        </RevealGroup>

        <Reveal delay={0.08}>
          <div className="mt-12">
            <ButtonLink href="/blog">View all posts</ButtonLink>
          </div>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
