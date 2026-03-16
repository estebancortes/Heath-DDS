import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-current/15 bg-current/[0.08]">
        <div className="absolute inset-1 rounded-full border border-bronze/35" />
        <span className="font-display text-lg tracking-[0.14em] text-current">HH</span>
      </div>

      <div className="leading-tight">
        <p className="font-display text-[0.92rem] uppercase tracking-[0.22em] text-current sm:text-[1rem]">
          Heath Hendrickson, DDS
        </p>
        <p className="mt-1 hidden text-[0.56rem] uppercase tracking-[0.38em] text-current/60 sm:block">
          Freedom through mastery
        </p>
      </div>
    </div>
  );
}
