import { Info } from "lucide-react";
import { featuredGalleryItems, galleryCategories } from "@/config/gallery";
import { Gallery } from "@/components/gallery/Gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function IllustrativeNote({ className, align = "center" }: { className?: string; align?: "center" | "left" }) {
  return (
    <p
      className={cn(
        "flex max-w-2xl items-start gap-2 text-sm text-muted",
        align === "center" ? "mx-auto justify-center text-center" : "text-left",
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0 text-periwinkle-deep" aria-hidden="true" />
      <span>
        Some photos here are illustrative photography (licensed from Pexels) showing styles you can discuss with us.
        Those are not events produced by The Royal Event Empire and are labelled as illustrative when opened.
      </span>
    </p>
  );
}

export function FeaturedCelebrations() {
  return (
    <section id="featured-celebrations" aria-labelledby="featured-heading" className="section-y">
      <div className="container-site">
        <SectionHeading
          id="featured-heading"
          align="center"
          eyebrow="The Celebration Collection"
          title="Moments Worth Remembering."
          description="Browse inspiration across weddings, haldi, mehendi, engagements, receptions, birthdays and corporate events."
          className="mb-12"
        />
        <Gallery items={featuredGalleryItems} categories={galleryCategories} />
        <IllustrativeNote className="mt-10" />
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/gallery" variant="secondary" arrow>
            View the Full Gallery
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
