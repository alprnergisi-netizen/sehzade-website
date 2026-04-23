import type { Metadata } from "next";
import { menuSections } from "@/lib/menu-data";
import { MenuClient } from "@/components/menu/menu-client";
import { LiquidChrome } from "@/components/ui/liquid-chrome";
import { BUSINESS_INFO, generateBreadcrumbSchema } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Full Menu — Kebabs, Pides, Breakfast & More",
  description:
    "Browse the full Şehzade menu — chargrilled kebabs, wood-fired pides, traditional Turkish breakfast, house-made pastries, vegetarian dishes, desserts & drinks. 100% Halal. Campbellfield, Melbourne.",
  keywords: [
    "Turkish menu Melbourne",
    "halal menu Melbourne",
    "Turkish kebab menu",
    "Turkish pide menu",
    "Turkish breakfast menu Melbourne",
    "Turkish gozleme Melbourne",
    "Turkish dessert Melbourne",
    "kunefe Melbourne",
    "lahmacun Melbourne",
    "Adana kebab Melbourne",
    "doner kebab menu",
    "vegetarian Turkish food Melbourne",
  ],
  alternates: { canonical: `${BUSINESS_INFO.url}/menu` },
  openGraph: {
    title: "Full Menu — Şehzade Kebab & Bakehouse Melbourne",
    description:
      "Chargrilled kebabs, wood-fired pides, traditional breakfast & Ottoman pastries. Full halal menu — dine in or order via Uber Eats.",
    url: `${BUSINESS_INFO.url}/menu`,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Şehzade Kebab & Bakehouse — Full Turkish menu Melbourne" }],
  },
};

export default function MenuPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: BUSINESS_INFO.url },
    { name: "Menu", url: `${BUSINESS_INFO.url}/menu` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      {/* Hero — pulls up behind the fixed navbar so animation fills 100% of the viewport */}
      <section
        className="relative overflow-hidden -mt-28"
        style={{ background: "#500001", minHeight: "100vh" }}
        aria-label="Menu page hero"
      >
        {/* LiquidChrome animation */}
        <LiquidChrome
          baseColor={[0.31, 0.0, 0.0]}
          speed={0.25}
          amplitude={0.5}
          interactive={true}
        />

        {/* Title — centred in the full viewport */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-8">
          <h1 className="font-playfair text-4xl sm:text-6xl lg:text-8xl xl:text-9xl font-bold text-white drop-shadow-2xl leading-none text-center px-4">
            Our Menu
          </h1>

          {/* Scroll indicator */}
          <div className="flex flex-col items-center gap-2 opacity-60 animate-bounce">
            <span className="text-white/70 text-xs font-medium tracking-widest uppercase">
              Scroll to explore
            </span>
            <svg
              className="w-5 h-5 text-white/70"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Menu content */}
      <div className="bg-cream min-h-screen">
        <MenuClient sections={menuSections} />
      </div>
    </>
  );
}
