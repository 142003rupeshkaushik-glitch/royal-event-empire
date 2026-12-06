"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ease } from "@/components/animations/variants";
import type { Step } from "@/config/services";
import { cn } from "@/lib/cn";

const defaultSteps: Step[] = [
  { title: "Let's Connect", text: "Understand your celebration, ideas, and requirements." },
  { title: "Plan & Imagine", text: "Discuss the concept, design direction, and event requirements." },
  { title: "Design & Coordinate", text: "Develop the event plan and coordinate confirmed arrangements." },
  { title: "Celebrate", text: "Bring the approved event vision to life." },
];

type Props = {
  steps?: Step[];
  eyebrow?: string;
  title?: string;
  className?: string;
};

/** Four-step horizontal process with a drawn connecting line (vertical on mobile). */
export function Process({
  steps = defaultSteps,
  eyebrow = "Our Process",
  title = "From Your First Idea to the Final Celebration.",
  className,
}: Props) {
  return (
    <section className={cn("section-y relative", className)}>
      <div className="container-site">
        <SectionHeading eyebrow={eyebrow} title={title} align="center" />

        <ol className="relative mt-16 grid gap-12 md:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* Connecting line — horizontal on desktop, vertical on mobile */}
          <motion.span
            aria-hidden="true"
            className="absolute left-0 right-0 top-8 hidden h-px origin-left bg-gradient-to-r from-periwinkle via-coral to-periwinkle lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1.6, ease }}
            style={{ marginInline: "12.5%" }}
          />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-8 left-8 top-8 w-px origin-top bg-gradient-to-b from-periwinkle via-coral to-periwinkle lg:hidden"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1.6, ease }}
          />
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              className="relative flex gap-6 lg:flex-col lg:items-center lg:text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, ease, delay: 0.25 + i * 0.18 }}
            >
              <span className="relative z-10 grid size-16 shrink-0 place-items-center rounded-full border border-ink/15 bg-cream font-serif text-2xl italic text-ink shadow-[0_0_0_8px_var(--color-cream)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-2 lg:pt-6">
                <h3 className="font-serif text-[1.65rem] leading-tight">{step.title}</h3>
                <p className="mt-2 max-w-xs text-muted lg:mx-auto">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
