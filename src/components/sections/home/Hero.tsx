import Image from "next/image";
import type { CSSProperties } from "react";
import { Clock, MapPin, Sparkle } from "lucide-react";
import { images } from "@/config/images";
import { business } from "@/config/business";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Full-bleed photographic hero with a bold, animated overlay statement.
 * All entrance animation is CSS-only (no JS required, no LCP delay) and is
 * disabled automatically under prefers-reduced-motion (see globals.css).
 */

const statement = ["Let's", "Make", "Your", "Moments"];

/** Delay helper for staggered CSS animations. */
const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/** Soft glowing "lantern" orbs that drift over the photo (decorative). */
const lanterns = [
  { className: "left-[8%] top-[18%] size-16 bg-coral/50", ms: 0 },
  { className: "left-[46%] top-[10%] size-10 bg-cream/60", ms: 1200 },
  { className: "right-[14%] top-[22%] size-20 bg-periwinkle/45", ms: 600 },
  { className: "right-[30%] top-[42%] size-8 bg-cream/50", ms: 2000 },
  { className: "left-[28%] top-[30%] size-6 bg-coral/60", ms: 2600 },
];

function OrbitBadge() {
  return (
    <div aria-hidden="true" className="absolute right-6 top-6 hidden animate-float md:block lg:right-10 lg:top-10">
      <div className="relative grid size-28 place-items-center rounded-full border border-cream/30 bg-ink/25 backdrop-blur-md lg:size-32">
        <svg viewBox="0 0 120 120" className="absolute inset-0 size-full animate-spin-slow">
          <defs>
            <path id="hero-orbit" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
          </defs>
          <text className="fill-cream text-[9.2px] font-semibold uppercase tracking-[0.32em]" style={{ fontFamily: "var(--font-sans)" }}>
            <textPath href="#hero-orbit">The Royal Event Empire · Najafgarh · Delhi ·</textPath>
          </text>
        </svg>
        <svg viewBox="0 0 40 40" className="size-10 text-coral">
          <path d="M8 30h24M10 27l-2-13 8 6 4-10 4 10 8-6-2 13Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="px-3 pb-3 md:px-5 md:pb-5">
      <div className="relative isolate flex min-h-[calc(100svh-6rem)] overflow-hidden rounded-[2rem] bg-ink md:min-h-[44rem] md:rounded-[3rem] lg:min-h-[calc(100svh-7.5rem)]">
        {/* Photo with slow cinematic settle */}
        <div className="absolute inset-0 -z-20 animate-ken-burns">
          <Image
            src={images.heroCelebrationLights.src}
            alt={images.heroCelebrationLights.alt}
            fill
            preload
            fetchPriority="high"
            quality={80}
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[50%_30%] saturate-[1.25] contrast-[1.05]"
          />
        </div>

        {/* Overlays: warm sunset tint + legibility gradient */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#ffb36b]/45 via-coral/25 to-periwinkle/20 mix-blend-overlay" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/65 via-ink/15 to-transparent" />

        {/* Drifting lantern glows */}
        {lanterns.map((l) => (
          <span
            key={l.className}
            aria-hidden="true"
            style={delay(l.ms)}
            className={`pointer-events-none absolute -z-10 rounded-full blur-xl animate-glow ${l.className}`}
          />
        ))}

        <OrbitBadge />

        <div className="container-site relative flex flex-col justify-end pb-12 pt-28 md:pb-16 lg:pb-20">
          <p
            style={delay(100)}
            className="inline-flex w-fit animate-fade-up items-center gap-2 rounded-full border border-cream/30 bg-cream/10 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-cream backdrop-blur-md"
          >
            <Sparkle className="size-3.5 fill-coral text-coral" aria-hidden="true" />
            Celebrations, beautifully curated
          </p>

          <h1
            id="hero-heading"
            style={delay(200)}
            className="mt-6 animate-fade-up text-sm font-semibold uppercase tracking-[0.22em] text-cream/85 md:text-base"
          >
            Your Trusted Event Planner in Najafgarh, Delhi
          </h1>

          {/* Bold animated overlay statement (decorative heading; H1 above carries SEO) */}
          <p className="display-hero mt-5 max-w-5xl text-cream [text-shadow:0_4px_40px_rgb(37_35_41/0.45)]">
            <span className="sr-only">Let&apos;s make your moments memorable.</span>
            <span aria-hidden="true">
              {statement.map((word, i) => (
                <span key={word} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <span style={delay(350 + i * 110)} className="inline-block animate-word-rise">
                    {word}
                  </span>
                  &nbsp;
                </span>
              ))}
              <span className="relative inline-block pb-[0.08em] align-bottom">
                <span style={delay(350 + statement.length * 110)} className="inline-block animate-word-rise italic text-coral">
                  Memorable.
                </span>
                <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-[0.18em] w-[96%] text-periwinkle">
                  <path
                    d="M3 16C80 4 220 2 297 13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1"
                    style={delay(1150)}
                    className="animate-draw"
                  />
                </svg>
              </span>
            </span>
          </p>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p style={delay(1000)} className="max-w-2xl animate-fade-up text-lg leading-relaxed text-cream/85 md:text-xl">
                <strong className="font-semibold text-cream">Every celebration deserves a royal touch.</strong> From dream
                weddings to birthdays, family functions and corporate events, we bring your special moments to life with
                creativity, elegance, and thoughtful planning.
              </p>

              <div style={delay(1150)} className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center">
                <EnquiryButton size="lg">Plan Your Celebration</EnquiryButton>
                <ButtonLink href="#featured-celebrations" variant="ghost" size="lg">
                  Explore Our Events
                </ButtonLink>
              </div>

              <p style={delay(1300)} className="mt-8 flex animate-fade-up items-center gap-2.5 text-sm text-cream/80">
                <span className="grid size-8 place-items-center rounded-full bg-cream/15 text-cream backdrop-blur">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                Your Event Planning Partner in Najafgarh, Delhi.
              </p>
            </div>

            <div style={delay(1400)} className="hidden animate-fade-up justify-end lg:col-span-5 lg:flex">
              <div className="flex items-center gap-3 rounded-2xl border border-cream/20 bg-cream/10 px-5 py-4 text-cream backdrop-blur-md">
                <span className="grid size-11 place-items-center rounded-full bg-mint text-mint-deep">
                  <Clock className="size-5" aria-hidden="true" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block font-semibold">Open every day</span>
                  <span className="text-cream/80">{business.hours.display.replace("Every day, ", "")}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
