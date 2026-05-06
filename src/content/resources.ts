export type Resource = {
  title: string;
  author?: string;
  description: string;
  link?: string;
  category: "book" | "podcast" | "health";
};

export const resourcesIntro = {
  eyebrow: "Resources",
  title: "What's helped along the way",
  description:
    "Books, podcasts, and practices Heath comes back to — shared here for anyone who could use them.",
};

export const resourceCategories = [
  { id: "book" as const, label: "Books" },
  { id: "podcast" as const, label: "Podcasts" },
  { id: "health" as const, label: "Health & Habits" },
];

export const resources: Resource[] = [
  {
    title: "Can't Hurt Me",
    author: "David Goggins",
    description:
      "This one hit different during a hard season. Goggins talks about suffering as a tool — not something to avoid but something to use. Changed how I think about difficult days in the operatory and at home.",
    category: "book",
  },
  {
    title: "Extreme Ownership",
    author: "Jocko Willink & Leif Babin",
    description:
      "Everything that's wrong is your fault. Sounds harsh but once you accept it, you stop blaming the market, your staff, your schedule. You just fix things.",
    category: "book",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    description:
      "The gym, the cold plunge, the reading — none of it works if you rely on motivation. This book is about building systems that run without willpower.",
    category: "book",
  },
  {
    title: "The Obstacle Is the Way",
    author: "Ryan Holiday",
    description:
      "Stoic philosophy applied to real life. When the practice felt like it was falling apart, this book helped me see the hard parts as the path, not something blocking the path.",
    category: "book",
  },
  {
    title: "Man's Search for Meaning",
    author: "Viktor Frankl",
    description:
      "Perspective. When things feel heavy — debt, family stress, career doubt — this book reminds you that meaning is something you create, not something you find.",
    category: "book",
  },
  {
    title: "Huberman Lab",
    author: "Dr. Andrew Huberman",
    description:
      "The cold plunge protocol, the morning sunlight routine, the sleep optimization — most of my health practices trace back to something I heard on this show.",
    category: "podcast",
  },
  {
    title: "The Tim Ferriss Show",
    author: "Tim Ferriss",
    description:
      "Ferriss interviews people who are the best in the world at one thing. That idea — mastery in a narrow lane — is the foundation of everything I've built.",
    category: "podcast",
  },
  {
    title: "Jocko Podcast",
    author: "Jocko Willink",
    description:
      "Discipline equals freedom. I listen to this before hard weeks. It's not motivational fluff — it's a guy who's been through real adversity talking about how to keep going.",
    category: "podcast",
  },
  {
    title: "Cold plunge (daily)",
    description:
      "3 minutes at 40°F after training. Resets the nervous system, kills inflammation, and forces you to be present. The hardest part is getting in. After that, everything else in your day feels manageable.",
    category: "health",
  },
  {
    title: "Strength training (4x/week)",
    description:
      "Surgery is physical. If your body breaks down, your hands break down. I train heavy compound lifts — squat, deadlift, press — because longevity in this profession requires it.",
    category: "health",
  },
  {
    title: "Morning sunlight (first 30 min)",
    description:
      "10 minutes of direct sunlight within 30 minutes of waking. Sounds simple but it fixed my sleep more than anything else I tried. Better sleep means better surgery.",
    category: "health",
  },
  {
    title: "Reading (30 min/day minimum)",
    description:
      "Not dental journals. Leadership, philosophy, history, business. The best surgeons I know are curious about everything, not just teeth.",
    category: "health",
  },
];
