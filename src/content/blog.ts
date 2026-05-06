export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
};

export const blogIntro = {
  eyebrow: "From Heath",
  title: "Things worth sharing",
  description: "Thoughts on surgery, health, mentorship, and building a life that works.",
};

export const blogPosts: BlogPost[] = [
  {
    slug: "why-i-only-do-one-procedure",
    title: "Why I only do one procedure",
    excerpt:
      "Everyone told me I was crazy for only doing wisdom teeth. 18 years later, that decision gave me more freedom than any of them have.",
    date: "2026-03-15",
    readTime: "5 min read",
    category: "Career",
  },
  {
    slug: "cold-plunge-changed-my-mornings",
    title: "How the cold plunge changed my mornings",
    excerpt:
      "I was skeptical. Then I tried it for 30 days. Now I can't start a day without it. Here's what actually happens when you get in cold water consistently.",
    date: "2026-02-28",
    readTime: "4 min read",
    category: "Health",
  },
  {
    slug: "what-dental-school-doesnt-teach",
    title: "What dental school doesn't teach you about building a practice",
    excerpt:
      "They teach you how to prep a crown. They don't teach you how to build a schedule that lets you be home for dinner. That's the gap I'm trying to close.",
    date: "2026-02-10",
    readTime: "6 min read",
    category: "Mentorship",
  },
];
