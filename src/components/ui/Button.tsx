import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "periwinkle" | "light" | "ghost";
export type ButtonSize = "md" | "lg" | "sm";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide whitespace-nowrap " +
  "transition-[background-color,color,box-shadow,transform,border-color] duration-300 ease-[var(--ease-royal)] " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-offset-4";

const variants: Record<ButtonVariant, string> = {
  // Coral is reserved for primary enquiry actions. Ink text keeps contrast at 5.7:1.
  primary:
    "bg-coral text-ink shadow-[0_10px_30px_-12px_rgb(255_113_113/0.8)] hover:bg-ink hover:text-cream hover:shadow-[0_14px_34px_-14px_rgb(37_35_41/0.7)]",
  secondary: "border border-ink/80 text-ink hover:bg-ink hover:text-cream",
  periwinkle: "bg-periwinkle text-ink hover:bg-ink hover:text-cream",
  light: "bg-cream text-ink hover:bg-coral",
  ghost: "border border-cream/70 text-cream hover:bg-cream hover:text-ink",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-7 text-base",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Animated arrow that nudges on hover. */
export function ButtonArrow({ className }: { className?: string }) {
  return (
    <ArrowUpRight
      aria-hidden="true"
      className={cn(
        "size-4 transition-transform duration-300 ease-[var(--ease-royal)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
        className,
      )}
    />
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: ReactNode;
  arrow?: boolean;
  /** Opens in a new tab with rel=noopener (external links such as WhatsApp / Maps). */
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

/** Link styled as a button. Internal hrefs use next/link; tel:/https: use <a>. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  icon,
  arrow,
  external,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && <ButtonArrow />}
    </>
  );
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal && !external) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {content}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
