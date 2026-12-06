import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/config/services";
import { serviceHref } from "@/config/services";
import { cn } from "@/lib/cn";

/** Photo-led service card. The whole card is one link (title is the accessible name). */
export function ServiceCard({ service, index, className }: { service: Service; index: number; className?: string }) {
  return (
    <article className={cn("group relative", className)}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-mint">
        <Image
          src={service.card.image.src}
          alt={service.card.image.alt}
          fill
          placeholder="blur"
          quality={70}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-royal)] group-hover:scale-[1.07]"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/10" />
        <span aria-hidden="true" className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 font-serif text-sm italic text-ink backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-6 flex items-start justify-between gap-6 px-1">
        <div>
          <h3 className="font-serif text-[1.85rem] leading-tight">
            <Link href={serviceHref(service.slug)} className="after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none">
              {service.card.title}
            </Link>
          </h3>
          <p className="mt-2 text-muted">{service.card.description}</p>
          <p aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.16em] text-ink">
            <span className="bg-[linear-gradient(var(--color-coral),var(--color-coral))] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
              Explore Service
            </span>
          </p>
        </div>
        <span aria-hidden="true" className="mt-1 grid size-12 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-coral group-hover:bg-coral">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      {/* Visible focus ring for the stretched link */}
      <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[2rem] ring-periwinkle-deep ring-offset-2 group-has-[:focus-visible]:ring-2" />
    </article>
  );
}
