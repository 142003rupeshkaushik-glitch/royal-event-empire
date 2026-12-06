import { Clock, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/metadata";
import { images } from "@/config/images";
import { business, maps } from "@/config/business";
import { whatsappLink } from "@/lib/whatsapp";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { LocationSection } from "@/components/sections/LocationSection";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

export const metadata = buildMetadata({
  title: "Contact Us — Event Planner in Najafgarh",
  description:
    "Contact The Royal Event Empire in Najafgarh, New Delhi. Call +91 87912 13201, message us on WhatsApp or send an enquiry for your wedding, birthday or event.",
  path: "/contact",
  image: images.engagementSetup,
});

function ContactCard({
  Icon,
  title,
  children,
  href,
  external,
  cta,
}: {
  Icon: LucideIcon | typeof WhatsAppIcon;
  title: string;
  children: ReactNode;
  href?: string;
  external?: boolean;
  cta?: string;
}) {
  return (
    <li className="group relative flex gap-5 rounded-[1.5rem] border border-line bg-white/70 p-6 transition-colors hover:bg-white">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mint text-mint-deep transition-colors group-hover:bg-periwinkle group-hover:text-ink">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div>
        <h2 className="font-serif text-2xl">{title}</h2>
        <div className="mt-1 text-muted">{children}</div>
        {href && cta && (
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="mt-3 inline-block text-sm font-semibold uppercase tracking-[0.14em] text-ink underline decoration-coral decoration-2 underline-offset-[6px] after:absolute after:inset-0 after:rounded-[1.5rem]"
          >
            {cta}
            {external && <span className="sr-only"> (opens in a new tab)</span>}
          </a>
        )}
      </div>
    </li>
  );
}

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-6 lg:pt-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-32 size-[30rem] rounded-full bg-periwinkle/20 blur-3xl" />
        <div className="container-site relative">
          <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} className="mb-10" />
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-5 inline-flex animate-fade-up items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-periwinkle" />
                Contact Us
              </p>
              <h1 className="display-1 animate-fade-up [animation-delay:80ms]">
                Let&apos;s plan your <em className="text-periwinkle-deep">celebration.</em>
              </h1>
              <p className="mt-7 animate-fade-up text-lg text-muted [animation-delay:160ms]">
                Tell us about your special occasion — a wedding, haldi, birthday or corporate event in Najafgarh, Dwarka
                or nearby. Call, WhatsApp or send the form and we will get back to you.
              </p>

              <ul className="mt-10 space-y-4">
                <ContactCard Icon={Phone} title="Call us" href={business.phone.href} cta="Call Now">
                  {business.phone.display}
                </ContactCard>
                <ContactCard Icon={WhatsAppIcon} title="WhatsApp" href={whatsappLink()} external cta="Enquire on WhatsApp">
                  Message us on {business.phone.display}
                </ContactCard>
                <ContactCard Icon={MapPin} title="Visit" href={maps.directionsUrl} external cta="Get Directions">
                  {business.address.singleLine}
                </ContactCard>
                <ContactCard Icon={Clock} title="Hours">
                  {business.hours.display}
                </ContactCard>
              </ul>
            </div>

            <div className="animate-fade-up [animation-delay:200ms] lg:col-span-7">
              <div id="enquiry-form" className="scroll-mt-28 rounded-[2rem] border border-line bg-cream-soft p-6 shadow-[0_40px_80px_-50px_rgb(37_35_41/0.45)] sm:p-10">
                <p className="eyebrow mb-3">Enquiry form</p>
                <h2 className="display-3">Tell us about your event</h2>
                <p className="mb-8 mt-2 text-muted">Only your name, phone number and event type are required.</p>
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
      <LocationSection title="Find us in Najafgarh, New Delhi." />
    </>
  );
}
