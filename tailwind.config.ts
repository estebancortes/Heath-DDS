import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        ivory: "var(--ivory)",
        bone: "var(--bone)",
        sand: "var(--sand)",
        smoke: "var(--smoke)",
        ember: "var(--ember)",
        bronze: "var(--bronze)",
        line: "var(--line)",
        mist: "var(--mist)",
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"],
      },
      boxShadow: {
        aura: "0 24px 80px rgba(14, 13, 12, 0.15)",
        panel: "0 24px 70px rgba(14, 13, 12, 0.12)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        "soft-grid":
          "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
        "light-grid":
          "linear-gradient(to right, rgba(20,16,14,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,16,14,0.06) 1px, transparent 1px)",
        "hero-glow":
          "radial-gradient(circle at top, rgba(197, 166, 110, 0.38), transparent 34%), radial-gradient(circle at 20% 40%, rgba(229, 218, 201, 0.15), transparent 38%)",
      },
    },
  },
  plugins: [],
};

export default config;
