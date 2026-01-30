import { cn } from "@/lib/utils";

interface ContentBlockProps {
  children: React.ReactNode;
  className?: string;
}

export function ContentBlock({ children, className }: ContentBlockProps) {
  return (
    <div className={cn("prose prose-lg max-w-none", className)}>
      {children}
    </div>
  );
}

interface BlockquoteProps {
  children: React.ReactNode;
  className?: string;
}

export function Blockquote({ children, className }: BlockquoteProps) {
  return (
    <blockquote
      className={cn(
        "border-l-4 border-ochre pl-6 py-2 my-8 text-lg italic text-midnight/80",
        className
      )}
    >
      {children}
    </blockquote>
  );
}

interface CalloutProps {
  children: React.ReactNode;
  variant?: "blue" | "purple" | "green" | "orange";
  className?: string;
}

export function Callout({ children, variant = "blue", className }: CalloutProps) {
  const variants = {
    blue: "bg-spring-blue-light/50 border-spring-blue",
    purple: "bg-amethyst-light/50 border-amethyst",
    green: "bg-yucca-light/50 border-yucca",
    orange: "bg-ochre-light/50 border-ochre",
  };

  return (
    <div
      className={cn(
        "rounded-card border-l-4 p-6 my-8",
        variants[variant],
        className
      )}
    >
      {children}
    </div>
  );
}

interface SectionProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ title, children, className }: SectionProps) {
  return (
    <section className={cn("mb-16", className)}>
      {title && <h2 className="mb-6">{title}</h2>}
      {children}
    </section>
  );
}
