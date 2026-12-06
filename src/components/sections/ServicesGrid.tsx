import { orderedServices, type Service } from "@/config/services";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { EnquiryButton } from "@/components/forms/EnquiryButton";

type Props = {
  services?: Service[];
  eyebrow?: string;
  title?: string;
  description?: string;
  headingAs?: "h1" | "h2";
  showFooterCta?: boolean;
};

export function ServicesGrid({
  services = orderedServices,
  eyebrow = "What We Create",
  title = "Beautifully Planned. Unforgettably Celebrated.",
  description = "Explore the celebrations we would love to help you plan. Every enquiry is discussed individually, so you can share exactly what you need.",
  headingAs = "h2",
  showFooterCta = true,
}: Props) {
  return (
    <section className="section-y relative bg-cream-soft">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading as={headingAs} eyebrow={eyebrow} title={title} description={description} />
          {showFooterCta && (
            <ButtonLink href="/services" variant="secondary" arrow className="self-start lg:self-auto">
              Explore Our Services
            </ButtonLink>
          )}
        </div>

        <RevealGroup as="ul" className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-y-20">
          {services.map((service, i) => (
            <RevealItem as="li" key={service.slug} className={i % 3 === 1 ? "lg:translate-y-14" : undefined}>
              <ServiceCard service={service} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>

        {showFooterCta && (
          <div className="mt-20 flex flex-col items-center gap-4 text-center lg:mt-28">
            <p className="text-muted">Planning something not listed here? Tell us about it.</p>
            <EnquiryButton variant="primary">Discuss Your Celebration</EnquiryButton>
          </div>
        )}
      </div>
    </section>
  );
}
