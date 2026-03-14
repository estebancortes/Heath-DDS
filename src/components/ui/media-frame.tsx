import Image from "next/image";
import { cn } from "@/lib/utils";

type MediaFrameProps = {
  src: string;
  alt: string;
  label?: string;
  caption?: string;
  aspect?: "portrait" | "landscape";
  tone?: "dark" | "light";
  priority?: boolean;
  className?: string;
};

const aspectClasses = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[6/4]",
};

const toneClasses = {
  dark: "border-white/10 bg-white/[0.04]",
  light: "border-black/8 bg-white/58",
};

export function MediaFrame({
  src,
  alt,
  label,
  caption,
  aspect = "portrait",
  tone = "dark",
  priority = false,
  className,
}: MediaFrameProps) {
  return (
    <figure
      className={cn(
        "panel-hover panel-shine group relative overflow-hidden rounded-[2rem] border p-3 shadow-panel",
        toneClasses[tone],
        className,
      )}
    >
      {label ? (
        <div
          className={cn(
            "absolute left-6 top-6 z-10 rounded-full border px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.3em]",
            tone === "dark"
              ? "border-white/12 bg-[rgba(10,12,15,0.56)] text-white/74"
              : "border-black/8 bg-white/72 text-ink/65",
          )}
        >
          {label}
        </div>
      ) : null}
      <div className={cn("relative overflow-hidden rounded-[1.5rem]", aspectClasses[aspect])}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={aspect === "portrait" ? "(min-width: 1024px) 36rem, 100vw" : "(min-width: 1024px) 42rem, 100vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <div className="soft-vignette" />
      </div>
      {caption ? (
        <figcaption
          className={cn(
            "px-2 pb-1 pt-4 text-sm leading-6",
            tone === "dark" ? "text-white/58" : "text-ink/62",
          )}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
