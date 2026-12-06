import Image from "next/image";
import type { ReactNode } from "react";
import type { SiteImage } from "@/config/images";
import { Breadcrumbs, type Crumb } from "@/components/seo/Breadcrumbs";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image?: SiteImage;
  crumbs: Crumb[];
  actions?: ReactNode;
};

/** Editorial hero for inner pages: text left, arched photo right (or text-only). */
export function PageHero({ eyebrow, title, description, image, crumbs, actions }: Props) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-32 size-[30rem] rounded-full bg-periwinkle/20 blur-3xl" />
      <div className="container-site relative grid items-center gap-12 pb-16 pt-6 md:pb-24 lg:grid-cols-12 lg:pt-10">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          <Breadcrumbs items={crumbs} className="mb-10 animate-fade-in" />
          <p className="eyebrow mb-5 inline-flex animate-fade-up items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-periwinkle" />
            {eyebrow}
          </p>
          <h1 className="display-1 animate-fade-up [animation-delay:80ms]">{title}</h1>
          {description && (
            <p className="mt-7 max-w-2xl animate-fade-up text-lg leading-relaxed text-muted [animation-delay:160ms] md:text-xl">
              {description}
            </p>
          )}
          {actions && <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row">{actions}</div>}
        </div>
        {image && (
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md animate-fade-in overflow-hidden rounded-arch bg-mint shadow-[0_40px_80px_-40px_rgb(37_35_41/0.55)] lg:ml-auto lg:mr-0">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload
                fetchPriority="high"
                placeholder="blur"
                quality={80}
                sizes="(min-width: 1024px) 28rem, 92vw"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
