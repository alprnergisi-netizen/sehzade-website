import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { PillarsSection } from "@/components/home/pillars-section";
import { FeaturedSection } from "@/components/home/featured-section";
import { GallerySection } from "@/components/home/gallery-section";
import { ReviewsSection } from "@/components/home/reviews-section";
import { LocationSection } from "@/components/home/location-section";
import { CtaBanner } from "@/components/home/cta-banner";
import { BUSINESS_INFO, generateBreadcrumbSchema } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Şehzade Kebab & Bakehouse — Melbourne's Finest Turkish Restaurant",
  description:
    "Melbourne's most authentic Turkish restaurant. Slow-roasted kebabs, wood-fired pides, traditional Ottoman breakfast & house-made pastries — all 100% Halal. Dine in or order via Uber Eats. Campbellfield, VIC.",
  alternates: { canonical: BUSINESS_INFO.url },
  openGraph: {
    title: "Şehzade Kebab & Bakehouse — Melbourne's Finest Turkish Restaurant",
    description:
      "Slow-roasted kebabs, wood-fired pides & Ottoman pastries. Melbourne's most authentic Turkish kitchen. 100% Halal certified.",
    url: BUSINESS_INFO.url,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Şehzade Kebab & Bakehouse — Melbourne's finest authentic Turkish restaurant" }],
  },
};

export default function HomePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: BUSINESS_INFO.url },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <HeroSection />
      <PillarsSection />
      <FeaturedSection />
      <GallerySection />
      <ReviewsSection />
      <LocationSection />
      <CtaBanner />
    </>
  );
}
