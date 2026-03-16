import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  tone?: "light" | "dark" | "sand";
  className?: string;
  children: React.ReactNode;
};

const toneClasses = {
  light: "bg-transparent text-ink",
  dark: "bg-ink text-ivory",
  sand: "bg-transparent text-ink",
};

export function SectionShell({
  id,
  tone = "light",
  className,
  children,
}: SectionShellProps) {
  return (
    <section id={id} className={cn("relative overflow-hidden py-20 md:py-28", toneClasses[tone], className)}>
      {children}
    </section>
  );
}
