import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "mb-4 text-xs font-semibold uppercase tracking-[0.28em]",
          tone === "dark" ? "text-sand" : "text-smoke",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "text-balance font-display text-4xl leading-[0.96] md:text-5xl lg:text-[4.3rem]",
          tone === "dark" ? "text-ivory" : "text-ink",
        )}
      >
        {title}
      </h2>
      <p className={cn("mt-5 max-w-2xl", align === "center" && "mx-auto")}>{description}</p>
    </div>
  );
}
