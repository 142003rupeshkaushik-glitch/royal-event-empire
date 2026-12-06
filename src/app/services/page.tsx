import { buildMetadata } from "@/lib/metadata";
import { images } from "@/config/images";
import { PageHero } from "@/components/ui/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Process } from "@/components/sections/Process";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FinalCta } from "@/components/sections/FinalCta";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { ButtonLink } from "@/components/ui/Button";
import { business } from "@/config/business";
import { Phone } from "lucide-react";

export const metadata = buildMetadata({
  title: "Event Planning & Wedding Services in Najafgarh",
  description:
    "Explore wedding planning, wedding decoration, haldi & mehendi, engagement, birthday and corporate event services from The Royal Event Empire in Najafgarh, Delhi.",
  path: "/services",
  image: images.mandapFortOutdoor,
  keywords: ["event management company in Najafgarh", "event organiser in Najafgarh", "wedding decoration in Najafgarh"],
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Event Planning & Decoration Services in Najafgarh, Delhi"
        description="Weddings, pre-wedding rituals, engagements, birthdays and corporate events — explore the celebrations we would love to help you plan, then tell us what you need."
        image={images.mandapFortOutdoor}
        crumbs={[{ label: "Services", href: "/services" }]}
        actions={
          <>
            <EnquiryButton size="lg">Plan Your Event</EnquiryButton>
            <ButtonLink href={business.phone.href} variant="secondary" size="lg" icon={<Phone className="size-4" aria-hidden="true" />}>
              Call Now
            </ButtonLink>
          </>
        }
      />
      <ServicesGrid
        eyebrow="Service Categories"
        title="Choose your celebration."
        description="Each service page shares ideas, our planning process and answers to common questions. Availability and scope are confirmed individually for every enquiry."
        showFooterCta={false}
      />
      <WhyChooseUs />
      <Process />
      <div className="pt-4">
        <FinalCta />
      </div>
    </>
  );
}
