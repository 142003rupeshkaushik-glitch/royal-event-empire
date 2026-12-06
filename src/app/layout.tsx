import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { EnquiryProvider } from "@/components/forms/EnquiryModal";
import { MotionProvider } from "@/components/animations/Reveal";
import { JsonLd, localBusinessSchema, websiteSchema } from "@/components/seo/JsonLd";
import { seo, siteUrl } from "@/config/seo";
import { business } from "@/config/business";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/** Bold display face — used for the hero statement. */
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.defaultTitle, template: seo.titleTemplate },
  description: seo.defaultDescription,
  applicationName: business.name,
  keywords: seo.keywords,
  formatDetection: { telephone: true, address: true },
  category: "Event planning",
  openGraph: { type: "website", locale: seo.locale, siteName: seo.siteName },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#FFF3E3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${dmSans.variable} ${playfair.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={localBusinessSchema()} />
        <JsonLd data={websiteSchema()} />
        <MotionProvider>
          <EnquiryProvider>
            <Header />
            <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
              {children}
            </main>
            <Footer />
            <FloatingContact />
          </EnquiryProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
