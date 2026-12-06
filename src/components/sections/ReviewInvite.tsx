import { Quote, Star } from "lucide-react";
import { business, reviewLink } from "@/config/business";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";

/**
 * Testimonials area. No reviews are shown until genuine, verified reviews are
 * added — instead visitors are invited to leave one. The Google rating badge
 * appears only after `business.googleRating.verified` is set to true.
 */
export function ReviewInvite() {
  const rating = business.googleRating;
  return (
    <section className="section-y">
      <div className="container-site">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-periwinkle-soft px-6 py-16 text-center md:px-16 md:py-24">
          <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 size-64 rounded-full bg-periwinkle/40 blur-2xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-10 size-72 rounded-full bg-coral/20 blur-2xl" />
          <div className="relative mx-auto max-w-2xl">
            <Quote className="mx-auto size-12 text-periwinkle-deep" strokeWidth={1.2} aria-hidden="true" />
            <p className="eyebrow mt-6">Kind Words. Beautiful Memories.</p>
            <h2 className="display-2 mt-5">Have We Been Part of Your Celebration?</h2>
            <p className="mt-6 text-lg text-muted">Your feedback helps us make every celebration even more special.</p>

            {rating.verified && rating.profileUrl && (
              <p className="mt-8 inline-flex items-center gap-3 rounded-full bg-white/70 px-5 py-2.5 text-sm">
                <span className="flex" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-coral text-coral" />
                  ))}
                </span>
                <span>
                  Rated <strong>{rating.value.toFixed(1)}</strong> from {rating.count} reviews on{" "}
                  <a href={rating.profileUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    Google
                  </a>
                  {rating.verifiedOn && <span className="text-muted"> (as of {rating.verifiedOn})</span>}
                </span>
              </p>
            )}

            <div className="mt-10 flex justify-center">
              <ButtonLink href={reviewLink} external variant="periwinkle" size="lg" arrow>
                Share Your Experience
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-muted">Opens our Google listing, where you can leave a review.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
