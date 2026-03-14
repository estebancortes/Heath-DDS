import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/6">
        <div className="absolute inset-1 rounded-full border border-bronze/30" />
        <span className="font-display text-xl tracking-[0.14em] text-ivory">HH</span>
      </div>
      <div className="leading-tight">
        <p className="font-display text-xl text-inherit">Heath Hendrickson</p>
        <p className="text-[0.62rem] uppercase tracking-[0.38em] text-current/60">DDS</p>
      </div>
    </div>
  );
}
