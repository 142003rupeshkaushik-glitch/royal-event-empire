import Image from "next/image";
import { Clock, MapPin, Sparkle } from "lucide-react";
import { images } from "@/config/images";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { ButtonLink } from "@/components/ui/Button";

/** Rotating circular monogram badge (decorative). */
function OrbitBadge({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <div className="relative grid size-28 place-items-center rounded-full bg-cream shadow-[0_20px_50px_-25px_rgb(37_35_41/0.5)] md:size-32">
        <svg viewBox="0 0 120 120" className="absolute inset-0 size-full animate-spin-slow">
          <defs>
            <path id="orbit" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
          </defs>
          <text className="fill-ink text-[9.2px] font-semibold uppercase tracking-[0.32em]" style={{ fontFamily: "var(--font-sans)" }}>
            <textPath href="#orbit">The Royal Event Empire · Najafgarh · Delhi ·</textPath>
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
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* Decorative soft shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-24 size-[34rem] rounded-full bg-periwinkle/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 size-[26rem] rounded-full bg-mint/70 blur-3xl" />

      <div className="container-site relative grid items-center gap-14 pb-20 pt-6 md:pb-28 lg:grid-cols-12 lg:gap-10 lg:pt-10">
        <div className="relative z-10 lg:col-span-6">
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-periwinkle/50 bg-white/60 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-periwinkle-deep backdrop-blur">
            <Sparkle className="size-3.5 fill-periwinkle text-periwinkle" aria-hidden="true" />
            Celebrations, beautifully curated
          </p>

          <h1 id="hero-heading" className="mt-7 animate-fade-up font-serif text-xl font-semibold text-muted [animation-delay:80ms] md:text-2xl">
            Your Trusted Event Planner in Najafgarh, Delhi
          </h1>

          <p className="display-1 mt-4 animate-fade-up font-semibold text-ink [animation-delay:160ms]">
            Every Celebration Deserves a{" "}
            <span className="relative inline-block text-periwinkle-deep">
              Royal
              <svg aria-hidden="true" viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-3 w-full text-coral">
                <path d="M2 14C50 4 150 4 198 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>{" "}
            Touch.
          </p>

          <p className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-muted [animation-delay:240ms] md:text-xl">
            From dream weddings to unforgettable celebrations, we bring your special moments to life with creativity,
            elegance, and thoughtful planning.
          </p>

          <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:320ms] sm:flex-row sm:items-center">
            <EnquiryButton size="lg">Plan Your Celebration</EnquiryButton>
            <ButtonLink href="#featured-celebrations" variant="secondary" size="lg">
              Explore Our Events
            </ButtonLink>
          </div>

          <p className="mt-9 flex animate-fade-up items-center gap-2.5 text-sm text-muted [animation-delay:400ms]">
            <span className="grid size-8 place-items-center rounded-full bg-mint text-mint-deep">
              <MapPin className="size-4" aria-hidden="true" />
            </span>
            Your Event Planning Partner in Najafgarh, Delhi.
          </p>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[34rem] animate-fade-in lg:ml-auto lg:mr-0">
            <div aria-hidden="true" className="absolute -inset-3 rounded-arch border border-periwinkle/60 md:-inset-4" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-arch bg-mint shadow-[0_40px_80px_-40px_rgb(37_35_41/0.55)]">
              <Image
                src={images.heroGardenStageLights.src}
                alt={images.heroGardenStageLights.alt}
                fill
                preload
                fetchPriority="high"
                quality={80}
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 34rem, 92vw"
                className="object-cover object-[50%_55%]"
              />
            </div>

            <div className="absolute -bottom-8 -left-4 hidden w-36 overflow-hidden rounded-[1.75rem] border-[6px] border-cream shadow-xl sm:block md:-left-12 md:w-44">
              <div className="relative aspect-[3/4]">
                <Image src={images.ceremonyPillarDetails.src} alt={images.ceremonyPillarDetails.alt} fill sizes="11rem" quality={70} className="object-cover" />
              </div>
            </div>

            <OrbitBadge className="absolute -top-6 left-2 animate-float md:-left-10 md:top-10" />

            <div className="absolute -right-2 bottom-10 flex items-center gap-3 rounded-2xl bg-cream/95 px-4 py-3 shadow-lg backdrop-blur md:-right-6">
              <span className="grid size-10 place-items-center rounded-full bg-mint text-mint-deep">
                <Clock className="size-5" aria-hidden="true" />
              </span>
              <span className="text-sm leading-tight">
                <span className="block font-semibold text-ink">Open every day</span>
                <span className="text-muted">8:00 AM – 11:00 PM</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
