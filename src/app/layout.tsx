import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileCta } from "@/components/layout/mobile-cta";
import { BASE_METADATA, BASE_VIEWPORT, KEYWORDS_MELBOURNE, generateLocalBusinessSchema, generateOrganizationSchema, BUSINESS_INFO } from "@/lib/seo-metadata";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = BASE_VIEWPORT;

export const metadata: Metadata = {
  ...BASE_METADATA,
  title: {
    template: "%s | Şehzade Kebab & Bakehouse Melbourne",
    default: "Şehzade Kebab & Bakehouse — Melbourne's Finest Turkish Restaurant",
  },
  description:
    "Şehzade Kebab & Bakehouse — Melbourne's most authentic Turkish restaurant. Hand-crafted kebabs, wood-fired pides, traditional breakfast & house-made pastries. 100% Halal certified. Campbellfield, VIC. Open Tue–Sun.",
  keywords: KEYWORDS_MELBOURNE,
  alternates: { canonical: BUSINESS_INFO.url },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "Şehzade Kebab & Bakehouse",
    title: "Şehzade Kebab & Bakehouse — Melbourne's Finest Turkish Restaurant",
    description:
      "Hand-crafted kebabs, wood-fired pides, traditional breakfast & Ottoman pastries. 100% Halal certified. Campbellfield, Melbourne.",
    url: BUSINESS_INFO.url,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Şehzade Kebab & Bakehouse — Melbourne's finest authentic Turkish restaurant",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Şehzade Kebab & Bakehouse — Melbourne's Finest Turkish Restaurant",
    description: "Hand-crafted kebabs, wood-fired pides & Ottoman pastries. 100% Halal. Campbellfield, Melbourne.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable}`}
    >
      <head>
        {/* Geo targeting for Campbellfield, Victoria, Australia */}
        <meta name="geo.position" content="-37.6584;145.0244" />
        <meta name="ICBM" content="-37.6584,145.0244" />
        <meta name="geo.placename" content="Campbellfield, Victoria, Australia" />
        <meta name="geo.region" content="AU-VIC" />
        
        {/* Local business schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateLocalBusinessSchema()),
          }}
        />
        
        {/* Organization schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateOrganizationSchema()),
          }}
        />

        {/* Preconnect to Google Fonts for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col">
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        <Navbar />
        <main className="flex-1" id="main-content">
          {children}
        </main>
        <Footer />
        <MobileCta />
      </body>
    </html>
  );
}
