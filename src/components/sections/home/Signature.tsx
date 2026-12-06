import Image from "next/image";
import { images } from "@/config/images";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { Reveal } from "@/components/animations/Reveal";

export function Signature() {
  return (
    <section aria-labelledby="signature-heading" className="relative isolate overflow-hidden bg-ink">
      <Image
        src={images.varmalaNight.src}
        alt={images.varmalaNight.alt}
        fill
        placeholder="blur"
        quality={70}
        sizes="100vw"
        className="-z-10 object-cover object-[50%_35%] opacity-90"
      />
      {/* Cinematic overlay: warm vignette + bottom gradient for legibility */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(37_35_41/0.55)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/10" />

      <div className="container-site flex min-h-[80svh] flex-col justify-end py-20 md:min-h-[88svh] md:py-28">
        <Reveal className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-periwinkle-soft">
            <span aria-hidden="true" className="h-px w-8 bg-periwinkle" />
            The Signature Experience
          </p>
          <h2 id="signature-heading" className="display-1 text-cream">
            Not Just Events. <em className="text-periwinkle">Experiences</em> That Stay With You.
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/85 md:text-xl">
            Beautiful celebrations are built through thoughtful details, harmonious design, and moments that bring
            people together.
          </p>
          <div className="mt-10">
            <EnquiryButton variant="light" size="lg">
              Let&apos;s Create Something Special
            </EnquiryButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
