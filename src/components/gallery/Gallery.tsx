"use client";

import { useCallback, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/config/gallery";
import { ease } from "@/components/animations/variants";
import { cn } from "@/lib/cn";

type Props = {
  items: GalleryItem[];
  categories: readonly GalleryCategory[];
  /** Accessible name for the filter group. */
  label?: string;
};

const spanClass = {
  tall: "row-span-2",
  wide: "col-span-2",
  square: "",
} as const;

const sizesFor = {
  tall: "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw",
  wide: "(min-width: 1024px) 50vw, (min-width: 768px) 66vw, 100vw",
  square: "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw",
} as const;

export function Gallery({ items, categories, label = "Filter celebrations by category" }: Props) {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const titleId = useId();

  const visible = useMemo(() => (filter === "All" ? items : items.filter((i) => i.category === filter)), [items, filter]);
  const available = useMemo(() => categories.filter((c) => items.some((i) => i.category === c)), [categories, items]);
  const current = index !== null ? visible[index] : null;

  const openAt = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length],
  );

  // If this page is hidden by route <Activity>, close the lightbox so it isn't open on return.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  return (
    <div>
      <div role="group" aria-label={label} className="-mx-1 mb-10 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] md:flex-wrap md:justify-center">
        {(["All", ...available] as const).map((c) => {
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={cn(
                "relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300",
                active ? "border-ink text-cream" : "border-line bg-white/60 text-muted hover:border-ink/40 hover:text-ink",
              )}
            >
              {active && (
                <motion.span layoutId={`${titleId}-filter`} className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{c}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "photo" : "photos"}
        {filter !== "All" ? ` in ${filter}` : ""}.
      </p>

      <motion.ul layout className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-3 md:gap-4 lg:auto-rows-[220px] lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item, i) => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease }}
              className={cn("relative", spanClass[item.span])}
            >
              <button
                type="button"
                onClick={() => openAt(i)}
                className="group relative block size-full overflow-hidden rounded-[1.25rem] bg-mint text-left md:rounded-[1.75rem]"
                aria-label={`View larger: ${item.image.alt}`}
              >
                <Image
                  src={item.image.src}
                  alt=""
                  fill
                  sizes={sizesFor[item.span]}
                  placeholder="blur"
                  quality={70}
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-royal)] group-hover:scale-[1.06]"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-ink/0 opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span aria-hidden="true" className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-cream md:inset-x-4 md:bottom-4">
                  <span>
                    <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream/80">{item.category}</span>
                    <span className="mt-0.5 hidden font-serif text-base leading-tight sm:block md:text-xl">{item.caption}</span>
                  </span>
                  <span className="grid size-9 shrink-0 translate-y-2 place-items-center rounded-full bg-cream/90 text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <Expand className="size-4" />
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-cream backdrop:bg-ink/80"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">
              <p className="text-sm text-cream/70" aria-live="polite">
                <span className="font-semibold text-cream">{(index ?? 0) + 1}</span> / {visible.length}
              </p>
              <button
                type="button"
                onClick={close}
                className="grid size-11 place-items-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream hover:text-ink"
                aria-label="Close gallery"
                autoFocus
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-24">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                  className="relative size-full"
                >
                  <Image src={current.image.src} alt={current.image.alt} fill sizes="100vw" quality={80} placeholder="blur" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              <button
                type="button"
                onClick={() => step(-1)}
                className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-ink md:left-6"
                aria-label="Previous photo"
              >
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-ink md:right-6"
                aria-label="Next photo"
              >
                <ChevronRight className="size-6" aria-hidden="true" />
              </button>
            </div>

            <div className="px-4 pb-6 pt-4 text-center md:px-8">
              <h2 id={titleId} className="font-serif text-2xl text-cream">
                {current.caption}
              </h2>
              <p className="mt-1 text-sm text-cream/70">
                {current.category}
                {current.image.illustrative && " · Illustrative photo (Pexels) — not an event by The Royal Event Empire"}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
