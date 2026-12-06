"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Menu, Phone, X } from "lucide-react";
import { Wordmark } from "@/components/layout/Wordmark";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { isActivePath, mainNav, serviceNav } from "@/config/navigation";
import { business } from "@/config/business";
import { whatsappLink } from "@/lib/whatsapp";
import { ease } from "@/components/animations/variants";
import { cn } from "@/lib/cn";

const noopSubscribe = () => () => {};

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);

  // Close the drawer whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) requestAnimationFrame(() => toggleRef.current?.focus());
  }, []);

  // Drawer: lock scroll, focus first link, trap focus, close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const drawer = drawerRef.current;
    const focusables = () =>
      Array.from(drawer?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    requestAnimationFrame(() => focusables()[0]?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;
      const els = focusables();
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, closeMenu]);

  // Close the drawer if the viewport grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500",
        scrolled || menuOpen
          ? "border-line/80 bg-cream/85 shadow-[0_8px_30px_-20px_rgb(37_35_41/0.35)] backdrop-blur-xl"
          : "border-transparent bg-cream/0",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <div className={cn("container-site flex items-center justify-between gap-6 transition-[height] duration-500", scrolled ? "h-[4.5rem]" : "h-20 lg:h-24")}>
        <Wordmark />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-line/70 bg-white/50 p-1.5 backdrop-blur">
            {mainNav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block rounded-full px-5 py-2 text-[0.92rem] font-medium transition-colors duration-300",
                      active ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-periwinkle/45"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={business.phone.href}
            className="hidden size-11 place-items-center rounded-full border border-line bg-white/60 text-ink transition-colors hover:bg-ink hover:text-cream md:grid"
            aria-label={`Call ${business.phone.display}`}
          >
            <Phone className="size-[1.1rem]" aria-hidden="true" />
          </a>
          <div className="hidden sm:block">
            <EnquiryButton size="md">Plan Your Event</EnquiryButton>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line bg-white/70 text-ink lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isClient &&
        createPortal(
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="overlay"
              className="fixed inset-0 top-0 z-40 bg-ink/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => closeMenu(false)}
              aria-hidden="true"
            />
            <motion.div
              key="drawer"
              id="mobile-menu"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed inset-y-0 right-0 z-50 flex w-[min(24rem,88vw)] flex-col overflow-y-auto bg-cream-soft px-6 pb-8 pt-5 shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease }}
            >
              <div className="flex items-center justify-between">
                <Wordmark onNavigate={() => closeMenu(false)} />
                <button
                  type="button"
                  className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink"
                  aria-label="Close menu"
                  onClick={() => closeMenu()}
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-10">
                <ul className="flex flex-col">
                  {mainNav.map((item, i) => {
                    const active = isActivePath(pathname, item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.05, duration: 0.4, ease }}
                        className="border-b border-line/80"
                      >
                        <Link
                          href={item.href}
                          onNavigate={() => closeMenu(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center justify-between py-4 font-serif text-3xl transition-colors",
                            active ? "text-periwinkle-deep" : "text-ink hover:text-periwinkle-deep",
                          )}
                        >
                          {item.label}
                          {active && <span className="size-2 rounded-full bg-coral" aria-hidden="true" />}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-8">
                <p className="eyebrow mb-3">Services</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {serviceNav.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} onNavigate={() => closeMenu(false)} className="text-muted hover:text-ink">
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-10">
                <EnquiryButton size="lg" className="w-full" onOpen={() => closeMenu(false)}>
                  Plan Your Event
                </EnquiryButton>
                <div className="grid grid-cols-2 gap-3">
                  <a href={business.phone.href} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/80 text-sm font-medium">
                    <Phone className="size-4" aria-hidden="true" /> Call Now
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-mint text-sm font-medium text-ink"
                  >
                    <WhatsAppIcon className="size-4" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <Clock className="size-4" aria-hidden="true" /> {business.hours.display}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
          document.body,
        )}
    </header>
  );
}
