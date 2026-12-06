import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ContentPlaceholder } from "@/components/ui/ContentPlaceholder";

export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: ReactNode }) {
  return (
    <section className="pb-24 pt-6 lg:pt-10">
      <div className="container-site">
        <Breadcrumbs items={[{ label: title, href: path }]} className="mb-10" />
        <p className="eyebrow mb-5">Legal</p>
        <h1 className="display-1 max-w-4xl">{title}</h1>
        <p className="mt-6 text-muted">Last updated: {updated}</p>
        <div className="mt-10 max-w-[46rem]">
          <ContentPlaceholder
            title="Please have this policy reviewed"
            hint="This is a plain-language starting point. Ask a qualified professional to review it against your actual practices and applicable Indian law before publishing."
            configPath={`src/app${path}/page.tsx`}
          />
        </div>
        <div className="prose-royal mt-12">{children}</div>
      </div>
    </section>
  );
}
