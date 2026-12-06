import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { EnquiryButton } from "@/components/forms/EnquiryButton";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display-1 mt-5 max-w-3xl">This page has wandered off the guest list.</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">The page you were looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/" variant="secondary" size="lg">
          Back to Home
        </ButtonLink>
        <EnquiryButton size="lg">Plan Your Event</EnquiryButton>
      </div>
    </section>
  );
}
