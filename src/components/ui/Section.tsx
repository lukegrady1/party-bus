import { cn } from "@/lib/cn";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  bg?: "default" | "low" | "lowest" | "container";
}

const bgStyles = {
  default: "",
  low: "bg-surface-container-low",
  lowest: "bg-surface-container-lowest",
  container: "bg-surface-container",
};

export function Section({ children, className, bg = "default" }: SectionProps) {
  return (
    <section className={cn("py-[120px]", bgStyles[bg], className)}>
      {children}
    </section>
  );
}
