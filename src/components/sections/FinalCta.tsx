import Image from "next/image";
import { Phone } from "lucide-react";
import { images, type SiteImage } from "@/config/images";
import { business } from "@/config/business";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import type { EventType } from "@/lib/validation";

type Props = {
  title?: string;
  description?: string;
  image?: SiteImage;
  eventType?: EventType;
};

export function FinalCta({
  title = "Your Dream Celebration Starts With One Conversation.",
  description = "Tell us about your special occasion. Let's explore how we can make it unforgettable.",
  image = images.venueFloralAisle,
  eventType,
}: Props) {
  return (
    <section className="px-3 pb-3 md:px-5 md:pb-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink md:rounded-[3rem]">
        <Image src={image.src} alt="" fill placeholder="blur" quality={70} sizes="100vw" className="-z-10 object-cover opacity-70" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/30" />
        <div className="container-site py-24 md:py-32 lg:py-40">
          <Reveal className="max-w-2xl">
            <p className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-periwinkle-soft">
              <span aria-hidden="true" className="h-px w-8 bg-periwinkle" />
              Plan Your Event
            </p>
            <h2 className="display-2 text-cream">{title}</h2>
            <p className="mt-6 text-lg text-cream/85 md:text-xl">{description}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <EnquiryButton size="lg" eventType={eventType}>
                Start Planning
              </EnquiryButton>
              <ButtonLink href={business.phone.href} variant="ghost" size="lg" icon={<Phone className="size-4" aria-hidden="true" />}>
                Call Us · {business.phone.display}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
