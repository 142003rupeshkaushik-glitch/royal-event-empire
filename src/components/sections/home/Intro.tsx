import Image from "next/image";
import { images } from "@/config/images";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { Flourish } from "@/components/icons/BrandIcons";

export function Intro() {
  return (
    <section aria-labelledby="intro-heading" className="section-y relative">
      <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal variant="scaleIn" className="relative order-2 lg:order-1 lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div aria-hidden="true" className="absolute -right-5 -top-5 h-full w-full rounded-arch bg-mint" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-arch">
              <Image
                src={images.ceremonyGarlandsSeaside.src}
                alt={images.ceremonyGarlandsSeaside.alt}
                fill
                placeholder="blur"
                quality={70}
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-cover"
              />
            </div>
            <p aria-hidden="true" className="absolute -bottom-6 -left-4 rotate-[-6deg] rounded-full bg-periwinkle px-5 py-2.5 font-serif text-lg italic text-ink shadow-lg md:-left-10">
              every detail, considered
            </p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <Reveal>
            <p className="eyebrow mb-5 inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-periwinkle" />
              The Art of Celebration
            </p>
            <h2 id="intro-heading" className="display-2 max-w-2xl">
              Turning Your Special Moments Into <em className="text-periwinkle-deep">Beautiful Memories.</em>
            </h2>
            <Flourish className="mt-8 h-4 w-16 text-coral" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
              Every celebration has a story worth telling. At The Royal Event Empire, we believe that the finest events
              are created through thoughtful details, beautiful design, and meaningful experiences. From intimate
              gatherings to grand wedding celebrations, our goal is to help make every occasion feel extraordinary.
            </p>
            <div className="mt-10">
              <ButtonLink href="/about" variant="secondary" arrow>
                Discover Our Story
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
