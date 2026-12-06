import Link from "next/link";
import { business } from "@/config/business";
import { cn } from "@/lib/cn";

/** Text-based serif wordmark: "THE ROYAL / EVENT EMPIRE" with a small crown-arch mark. */
export function Wordmark({ tone = "dark", className, onNavigate }: { tone?: "dark" | "light"; className?: string; onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onNavigate={onNavigate}
      className={cn("group inline-flex items-center gap-3", tone === "light" ? "text-cream" : "text-ink", className)}
      aria-label={`${business.name} — home`}
    >
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden="true">
        <path d="M6 36V18a14 14 0 0 1 28 0v18" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12 36V20a8 8 0 0 1 16 0v16" fill="none" stroke="var(--color-coral)" strokeWidth="1.4" className="transition-[stroke] duration-500 group-hover:stroke-[var(--color-periwinkle)]" />
        <path d="M14.5 10.5 17 6l3 3.2L23 6l2.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="20" cy="27" r="1.6" fill="currentColor" />
      </svg>
      <span className="font-serif leading-[0.95] tracking-[0.18em] uppercase">
        <span className="block text-[0.72rem] font-medium">{business.wordmark.top}</span>
        <span className="block text-[1.02rem] font-semibold">{business.wordmark.bottom}</span>
      </span>
    </Link>
  );
}
