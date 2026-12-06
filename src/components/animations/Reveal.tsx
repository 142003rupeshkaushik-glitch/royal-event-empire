"use client";

import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { stagger, variantMap, type VariantName } from "./variants";

type RevealProps = {
  children: ReactNode;
  variant?: VariantName;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "ul" | "ol" | "article" | "figure";
};

const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Scroll-triggered reveal. Honours prefers-reduced-motion via MotionProvider. */
export function Reveal({ children, variant = "fadeUp", delay = 0, className, as = "div" }: RevealProps) {
  const Comp = motion[as];
  const v = variantMap[variant];
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={{
        hidden: v.hidden,
        visible: {
          ...(v.visible as object),
          transition: { ...((v.visible as { transition?: object }).transition ?? {}), delay },
        },
      }}
    >
      {children}
    </Comp>
  );
}

/** Parent that staggers <RevealItem> children. */
export function RevealGroup({
  children,
  className,
  gap = 0.1,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  as?: "div" | "ul" | "ol";
}) {
  const Comp = motion[as];
  return (
    <Comp className={className} initial="hidden" whileInView="visible" viewport={viewport} variants={stagger(gap)}>
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  variant = "fadeUp",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  variant?: VariantName;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={variantMap[variant]}>
      {children}
    </Comp>
  );
}

/** Applies the user's reduced-motion preference to every Framer animation. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
