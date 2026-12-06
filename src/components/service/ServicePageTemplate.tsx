import Image from "next/image";
import { Phone } from "lucide-react";
import { getService, orderedServices } from "@/config/services";
import { business } from "@/config/business";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Faq } from "@/components/ui/Faq";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { Process } from "@/components/sections/Process";
import { FinalCta } from "@/components/sections/FinalCta";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { JsonLd, faqSchema, serviceSchema } from "@/components/seo/JsonLd";
import { IllustrativeNote } from "@/components/sections/home/FeaturedCelebrations";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { serviceWhatsappLink } from "@/lib/whatsapp";

/** One template for every service page — content comes from src/config/services.ts. */
export function ServicePageTemplate({ slug }: { slug: string }) {
  const s = getService(slug);
  const related = s.related
    .map((r) => orderedServices.find((x) => x.slug === r))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <JsonLd data={serviceSchema(s.slug)} />
      <JsonLd data={faqSchema(s.faqs)} />

      <PageHero
        eyebrow={s.hero.eyebrow}
        title={s.hero.headline}
        description={s.hero.supporting}
        image={s.hero.image}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: s.name, href: `/services/${s.slug}` },
        ]}
        actions={
          <>
            <EnquiryButton size="lg" eventType={s.eventType}>
              Discuss Your Celebration
            </EnquiryButton>
            <ButtonLink href={serviceWhatsappLink(s.name)} external variant="secondary" size="lg" icon={<WhatsAppIcon className="size-4" />}>
              Enquire on WhatsApp
            </ButtonLink>
          </>
        }
      />

      {/* Introduction */}
      <section className="section-y bg-cream-soft">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Introduction" title={s.intro.heading} />
          </div>
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-7 lg:pt-12">
            {s.intro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="rounded-2xl bg-mint/60 px-5 py-4 text-base text-ink">
              Availability and scope are confirmed individually for every enquiry — share your date and requirements and
              we will let you know what we can arrange.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Atmosphere & inspiration */}
      <section className="section-y">
        <div className="container-site">
          <SectionHeading eyebrow="Atmosphere & Design" title={s.ideas.heading} description={s.ideas.intro} />
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <RevealGroup as="ol" className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
              {s.ideas.items.map((idea, i) => (
                <RevealItem as="li" key={idea.title} className="flex gap-5 rounded-[1.5rem] border border-line bg-white/70 p-6">
                  <span className="font-serif text-3xl italic text-periwinkle-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-serif text-2xl">{idea.title}</span>
                    <span className="mt-1 block text-muted">{idea.text}</span>
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              {s.gallery.map((img, i) => (
                <Reveal
                  key={img.sourceUrl ?? img.alt}
                  variant="scaleIn"
                  delay={i * 0.1}
                  className={i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-[4/5]"}
                >
                  <figure className="relative size-full overflow-hidden rounded-[1.5rem] bg-mint">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      placeholder="blur"
                      quality={70}
                      sizes={i === 0 ? "(min-width: 1024px) 40vw, 92vw" : "(min-width: 1024px) 20vw, 46vw"}
                      className="object-cover transition-transform duration-[1.2s] hover:scale-105"
                    />
                  </figure>
                </Reveal>
              ))}
              <IllustrativeNote align="left" className="col-span-2 mt-2" />
            </div>
          </div>
        </div>
      </section>

      <Process steps={s.process} eyebrow="Planning Process" title={`How we plan your ${s.noun}`} className="bg-cream-soft" />

      {/* FAQ */}
      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
            <Reveal delay={0.1} className="mt-8 space-y-3">
              <p className="text-muted">Have a question that isn&apos;t answered here?</p>
              <ButtonLink href={business.phone.href} variant="secondary" icon={<Phone className="size-4" aria-hidden="true" />}>
                Call Now
              </ButtonLink>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Faq items={s.faqs} />
          </div>
        </div>
      </section>

      {/* Related services */}
      {related.length > 0 && (
        <section className="section-y bg-mint/50">
          <div className="container-site">
            <SectionHeading eyebrow="Related Services" title="You may also like" />
            <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <ServiceCard service={r} index={orderedServices.indexOf(r)} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="pt-16 md:pt-24">
        <FinalCta
          title={`Let's plan your ${s.noun}.`}
          description="Share your date, venue and ideas. We will get back to you to discuss your requirements."
          image={s.card.image}
          eventType={s.eventType}
        />
      </div>
    </>
  );
}
