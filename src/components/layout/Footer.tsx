import Link from "next/link";
import { Clock, MapPin, Phone, Navigation } from "lucide-react";
import { Wordmark } from "@/components/layout/Wordmark";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { business, maps } from "@/config/business";
import { legalNav, mainNav, serviceNav } from "@/config/navigation";
import { whatsappLink } from "@/lib/whatsapp";

const linkClass = "text-cream/75 transition-colors hover:text-coral";

export function Footer() {
  const socials = [
    { label: "Instagram", href: business.social.instagram, Icon: InstagramIcon },
    { label: "Facebook", href: business.social.facebook, Icon: FacebookIcon },
  ];

  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[28rem] rounded-full bg-periwinkle/15 blur-3xl" />
      <div className="container-site relative pb-10 pt-20 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] lg:gap-10">
          <div className="max-w-sm">
            <Wordmark tone="light" />
            <p className="mt-6 text-cream/75">
              An event planning and wedding planning company based in Najafgarh, New Delhi — welcoming enquiries for
              weddings, family functions and celebrations across Dwarka and West Delhi.
            </p>
            <ul className="mt-8 flex flex-wrap items-center gap-3" aria-label="Social media">
              {socials.map(({ label, href, Icon }) =>
                href ? (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid size-11 place-items-center rounded-full border border-cream/25 transition-colors hover:border-coral hover:bg-coral hover:text-ink"
                      aria-label={`${label} (opens in a new tab)`}
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                ) : (
                  // Placeholder until a real profile URL is added in src/config/business.ts
                  <li key={label} className="flex items-center gap-2 whitespace-nowrap rounded-full border border-dashed border-cream/25 px-3 py-2 text-xs text-cream/60">
                    <Icon className="size-4" />
                    <span>{label} — coming soon</span>
                  </li>
                ),
              )}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-periwinkle">Explore</h2>
            <ul className="mt-5 space-y-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-periwinkle">Services</h2>
            <ul className="mt-5 space-y-3">
              {serviceNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-periwinkle">Visit & Contact</h2>
            <address className="mt-5 space-y-4 not-italic">
              <p className="flex gap-3 text-cream/75">
                <MapPin className="mt-1 size-4 shrink-0 text-coral" aria-hidden="true" />
                <span>
                  {business.address.lines[0]}
                  <br />
                  {business.address.lines[1]}
                </span>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-coral" aria-hidden="true" />
                <a href={business.phone.href} className={linkClass}>
                  {business.phone.display}
                </a>
              </p>
              <p className="flex gap-3">
                <WhatsAppIcon className="mt-1 size-4 shrink-0 text-coral" />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
              <p className="flex gap-3 text-cream/75">
                <Clock className="mt-1 size-4 shrink-0 text-coral" aria-hidden="true" />
                {business.hours.display}
              </p>
              <p className="flex gap-3">
                <Navigation className="mt-1 size-4 shrink-0 text-coral" aria-hidden="true" />
                <a href={maps.directionsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/15 pt-8 text-sm text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 The Royal Event Empire. All Rights Reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
