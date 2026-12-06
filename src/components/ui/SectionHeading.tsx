import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/animations/Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2" | "h3";
  tone?: "dark" | "light";
  id?: string;
};

/** Eyebrow + serif headline + optional lead paragraph, with a gentle reveal. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
  as: Heading = "h2",
  tone = "dark",
  id,
}: Props) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <p
          className={cn(
            "eyebrow mb-5 inline-flex items-center gap-3",
            tone === "light" && "text-periwinkle-soft",
          )}
        >
          <span aria-hidden="true" className={cn("h-px w-8", tone === "light" ? "bg-periwinkle-soft" : "bg-periwinkle")} />
          {eyebrow}
        </p>
      )}
      <Heading id={id} className={cn("display-2", tone === "light" && "text-cream", titleClassName)}>
        {title}
      </Heading>
      {description && (
        <div
          className={cn(
            "mt-6 text-lg leading-relaxed",
            tone === "light" ? "text-cream/85" : "text-muted",
            align === "center" && "mx-auto max-w-2xl",
          )}
        >
          {description}
        </div>
      )}
    </Reveal>
  );
}
