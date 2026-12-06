import { Fingerprint, Gem, HeartHandshake, Palette, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/animations/Reveal";

const features: { title: string; text: string; Icon: LucideIcon }[] = [
  { title: "Creative Event Styling", text: "Beautiful concepts designed around the atmosphere of your celebration.", Icon: Palette },
  { title: "Attention to Detail", text: "Thoughtful planning with care given to every little detail.", Icon: Gem },
  { title: "Personalised Celebrations", text: "Every celebration should feel personal, meaningful, and unique.", Icon: Fingerprint },
  { title: "Memorable Experiences", text: "Creating an atmosphere your guests will remember.", Icon: HeartHandshake },
];

export function WhyChooseUs() {
  return (
    <section className="section-y relative overflow-hidden bg-mint">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 size-80 rounded-full border border-ink/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 top-24 size-80 rounded-full border border-ink/10" />
      <div className="container-site relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Choose Us"
              title={
                <>
                  Thoughtful Details. <em className="text-mint-deep">Beautifully</em> Executed.
                </>
              }
              description="What we care about when we help plan a celebration — the qualities we bring to every conversation."
            />
          </div>
          <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {features.map(({ title, text, Icon }, i) => (
              <RevealItem
                as="li"
                key={title}
                className={`group rounded-[1.75rem] border border-white/60 bg-white/55 p-7 backdrop-blur transition-[background-color,transform] duration-500 hover:-translate-y-1 hover:bg-white md:p-8 ${i % 2 === 1 ? "sm:translate-y-10" : ""}`}
              >
                <span className="grid size-14 place-items-center rounded-full border border-ink/15 text-ink transition-colors duration-500 group-hover:border-periwinkle group-hover:bg-periwinkle">
                  <Icon className="size-6" strokeWidth={1.4} aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-serif text-[1.7rem] leading-tight">{title}</h3>
                <p className="mt-3 text-muted">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
