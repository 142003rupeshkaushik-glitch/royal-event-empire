import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { business, maps } from "@/config/business";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { whatsappLink } from "@/lib/whatsapp";

type Props = {
  title?: string;
  description?: string;
  headingAs?: "h2" | "h3";
};

export function LocationSection({
  title = "Bringing Beautiful Celebrations to Najafgarh & Beyond.",
  description = "Looking for an event planner or wedding planner in Najafgarh, Delhi? The Royal Event Empire is based in the Najafgarh area and welcomes enquiries for celebrations across nearby locations.",
  headingAs = "h2",
}: Props) {
  return (
    <section className="section-y bg-cream-soft">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Visit & Local Presence" title={title} description={description} as={headingAs} />
            <Reveal delay={0.1}>
              <address className="mt-10 rounded-[2rem] border border-line bg-white p-7 not-italic md:p-8">
                <p className="font-serif text-2xl">{business.name}</p>
                <ul className="mt-5 space-y-4 text-muted">
                  <li className="flex gap-3">
                    <MapPin className="mt-1 size-5 shrink-0 text-coral-deep" aria-hidden="true" />
                    <span>
                      {business.address.lines[0]}
                      <br />
                      {business.address.lines[1]}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-1 size-5 shrink-0 text-coral-deep" aria-hidden="true" />
                    <span>
                      <span className="sr-only">Phone: </span>
                      <a href={business.phone.href} className="font-medium text-ink underline-offset-4 hover:underline">
                        {business.phone.display}
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-1 size-5 shrink-0 text-coral-deep" aria-hidden="true" />
                    <span>
                      <span className="sr-only">Hours: </span>
                      {business.hours.display}
                    </span>
                  </li>
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={maps.directionsUrl} external variant="primary" icon={<Navigation className="size-4" aria-hidden="true" />}>
                    Get Directions
                  </ButtonLink>
                  <ButtonLink href={whatsappLink()} external variant="secondary" icon={<WhatsAppIcon className="size-4" />}>
                    WhatsApp
                  </ButtonLink>
                </div>
              </address>
            </Reveal>
          </div>

          <Reveal variant="fadeIn" className="lg:col-span-7">
            <div className="relative h-[24rem] overflow-hidden rounded-[2rem] border border-line bg-mint shadow-[0_30px_60px_-40px_rgb(37_35_41/0.5)] md:h-full md:min-h-[34rem]">
              <iframe
                title={`Map showing ${business.name}, Najafgarh, New Delhi`}
                src={maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0 grayscale-[25%] sepia-[10%]"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
