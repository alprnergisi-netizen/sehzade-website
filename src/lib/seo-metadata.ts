import type { Metadata, Viewport } from "next";

const BUSINESS_COORDS = { latitude: -37.6584, longitude: 145.0244 };

export const BUSINESS_INFO = {
  name: "Şehzade Kebab & Bakehouse",
  shortName: "Şehzade",
  tagline: "Melbourne's Finest Authentic Turkish Kitchen",
  description:
    "Şehzade Kebab & Bakehouse — Melbourne's most authentic Turkish restaurant. Hand-crafted kebabs, wood-fired pides, traditional breakfast, and house-made pastries. 100% Halal. Campbellfield, VIC.",
  fullDescription:
    "Born from generations of Ottoman culinary tradition, Şehzade Kebab & Bakehouse brings the soul of Türkiye to Melbourne's north. Every dish is made from scratch — slow-roasted meats, hand-rolled doughs, house-blended spices. Dine in or order via Uber Eats. 100% Halal certified. Open Tuesday to Sunday.",
  url: "https://sehzade.com.au",
  phone: "+61 3 9308 8240",
  email: "info@sehzade.com.au",
  address: {
    streetAddress: "U1/2122 Hume Highway",
    addressLocality: "Campbellfield",
    addressRegion: "VIC",
    postalCode: "3061",
    addressCountry: "AU",
  },
  hours: {
    monday: null,
    tuesdayFriday: { open: "09:00", close: "15:30" },
    saturday: { open: "10:00", close: "15:30" },
    sunday: { open: "10:00", close: "15:30" },
  },
  priceRange: "$$",
  amenities: ["Dine-in", "Takeaway", "Uber Eats delivery", "Outdoor seating", "Vegetarian options", "Kids menu", "Halal certified"],
  socialMedia: {
    instagram: "https://instagram.com/sehzadekb",
  },
};

export const KEYWORDS_MELBOURNE = [
  // Brand
  "Şehzade Kebab & Bakehouse",
  "Sehzade Melbourne",
  "Sehzade Campbellfield",
  "Sehzade Turkish restaurant",

  // Core intent — high search volume
  "best Turkish restaurant Melbourne",
  "authentic Turkish food Melbourne",
  "Turkish restaurant Melbourne",
  "Turkish cuisine Melbourne",
  "halal restaurant Melbourne",
  "halal food Melbourne",
  "halal certified restaurant Melbourne",

  // Dish-level — high commercial intent
  "Turkish kebab Melbourne",
  "Adana kebab Melbourne",
  "shish kebab Melbourne",
  "doner kebab Melbourne",
  "Turkish pide Melbourne",
  "lahmacun Melbourne",
  "Turkish breakfast Melbourne",
  "gozleme Melbourne",
  "kunefe Melbourne",
  "Turkish meze Melbourne",
  "Turkish baklava Melbourne",
  "Turkish coffee Melbourne",

  // Location-specific
  "Turkish restaurant Campbellfield",
  "Turkish food Hume Highway",
  "Turkish restaurant northern suburbs Melbourne",
  "Turkish restaurant Thomastown",
  "Turkish restaurant Coburg",
  "Turkish restaurant Glenroy",
  "Turkish restaurant Preston",
  "Turkish restaurant Brunswick",
  "Turkish restaurant Broadmeadows",
  "halal restaurant Campbellfield",
  "halal food northern Melbourne",

  // Service
  "Turkish takeaway Melbourne",
  "Turkish Uber Eats Melbourne",
  "Turkish food delivery Melbourne",
  "Turkish catering Melbourne",
  "halal catering Melbourne",
  "Turkish group dining Melbourne",
  "Turkish restaurant dine in Melbourne",

  // Descriptive / informational
  "best halal kebab Melbourne",
  "wood-fired pide Melbourne",
  "Ottoman cuisine Melbourne",
  "Turkish bakery Melbourne",
  "fresh Turkish bread Melbourne",
];

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${BUSINESS_INFO.url}/#restaurant`,
    name: BUSINESS_INFO.name,
    image: [
      `${BUSINESS_INFO.url}/og-image.png`,
      `${BUSINESS_INFO.url}/mixed-grill.jpg`,
      `${BUSINESS_INFO.url}/lahmacun.jpg`,
    ],
    description: BUSINESS_INFO.fullDescription,
    url: BUSINESS_INFO.url,
    telephone: BUSINESS_INFO.phone,
    email: BUSINESS_INFO.email,
    priceRange: BUSINESS_INFO.priceRange,
    servesCuisine: ["Turkish", "Ottoman", "Middle Eastern", "Halal"],
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.streetAddress,
      addressLocality: BUSINESS_INFO.address.addressLocality,
      addressRegion: BUSINESS_INFO.address.addressRegion,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: BUSINESS_INFO.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_COORDS.latitude,
      longitude: BUSINESS_COORDS.longitude,
    },
    hasMap: `https://maps.google.com/?q=${BUSINESS_COORDS.latitude},${BUSINESS_COORDS.longitude}`,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: BUSINESS_INFO.hours.tuesdayFriday!.open,
        closes: BUSINESS_INFO.hours.tuesdayFriday!.close,
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: BUSINESS_INFO.hours.saturday!.open,
        closes: BUSINESS_INFO.hours.saturday!.close,
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: BUSINESS_INFO.hours.sunday!.open,
        closes: BUSINESS_INFO.hours.sunday!.close,
      },
    ],
    amenityFeature: BUSINESS_INFO.amenities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    sameAs: [BUSINESS_INFO.socialMedia.instagram],
    potentialAction: {
      "@type": "OrderAction",
      target: "https://www.ubereats.com/au/store/sehzade-kebab-and-bakehouse-campbellfield/v_xibIEOU9OdB3DUSnuTbw",
    },
  };
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BUSINESS_INFO.url}/#organization`,
    name: BUSINESS_INFO.name,
    url: BUSINESS_INFO.url,
    logo: `${BUSINESS_INFO.url}/logo.png`,
    telephone: BUSINESS_INFO.phone,
    email: BUSINESS_INFO.email,
    sameAs: [BUSINESS_INFO.socialMedia.instagram],
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.streetAddress,
      addressLocality: BUSINESS_INFO.address.addressLocality,
      addressRegion: BUSINESS_INFO.address.addressRegion,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: BUSINESS_INFO.address.addressCountry,
    },
  };
}

export const BASE_METADATA: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.url),
  applicationName: BUSINESS_INFO.name,
  authors: [{ name: BUSINESS_INFO.name, url: BUSINESS_INFO.url }],
  creator: BUSINESS_INFO.name,
  publisher: BUSINESS_INFO.name,
  category: "Restaurant",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: BUSINESS_INFO.name,
  },
  formatDetection: { telephone: true },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const BASE_VIEWPORT: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};
