import { buildMetadata } from "@/lib/metadata";
import { images } from "@/config/images";
import { galleryCategories, galleryItems } from "@/config/gallery";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Gallery } from "@/components/gallery/Gallery";
import { IllustrativeNote } from "@/components/sections/home/FeaturedCelebrations";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({
  title: "Event & Wedding Decoration Gallery",
  description:
    "Browse wedding, haldi, mehendi, engagement, reception, birthday and corporate event inspiration, then plan your celebration with The Royal Event Empire in Najafgarh.",
  path: "/gallery",
  image: images.venueFloralAisle,
});

export default function GalleryPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-6 lg:pt-10">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-24 size-[30rem] rounded-full bg-mint blur-3xl" />
        <div className="container-site relative">
          <Breadcrumbs items={[{ label: "Gallery", href: "/gallery" }]} className="mb-10" />
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="eyebrow mb-5 inline-flex animate-fade-up items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-periwinkle" />
              The Celebration Collection
            </p>
            <h1 className="display-1 animate-fade-up [animation-delay:80ms]">
              Moments Worth <em className="text-periwinkle-deep">Remembering.</em>
            </h1>
            <p className="mt-7 animate-fade-up text-lg text-muted [animation-delay:160ms] md:text-xl">
              A curated collection of celebration styles — filter by occasion and open any photo for a closer look.
            </p>
          </div>
          <IllustrativeNote className="mb-12" />
          <Gallery items={galleryItems} categories={galleryCategories} label="Filter gallery by category" />
        </div>
      </section>
      <FinalCta
        title="Seen a style you love?"
        description="Tell us which looks caught your eye and we will discuss ideas for your own celebration."
        image={images.receptionVenueFlorals}
      />
    </>
  );
}
