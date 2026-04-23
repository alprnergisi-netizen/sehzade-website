import type { Metadata } from "next";
import { Phone, MapPin, Clock, Star, AlertCircle } from "lucide-react";
import { BUSINESS_INFO, generateBreadcrumbSchema } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Order Now — Dine In, Takeaway & Uber Eats",
  description:
    "Order from Şehzade Kebab & Bakehouse. Call us for takeaway & dine-in, or order via Uber Eats for delivery. Open Tue–Sun in Campbellfield, Melbourne. 100% Halal.",
  keywords: [
    "order Turkish food Melbourne",
    "Turkish takeaway Melbourne",
    "Turkish food Uber Eats Melbourne",
    "halal food delivery Melbourne",
    "Turkish restaurant Campbellfield hours",
    "Sehzade order online",
    "Turkish dine in Melbourne",
    "best halal takeaway Melbourne",
  ],
  alternates: { canonical: `${BUSINESS_INFO.url}/order` },
  openGraph: {
    title: "Order Now — Şehzade Kebab & Bakehouse Melbourne",
    description:
      "Call for takeaway & dine-in or order via Uber Eats. Open Tue–Sun in Campbellfield. Melbourne's finest halal Turkish kitchen.",
    url: `${BUSINESS_INFO.url}/order`,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Order from Şehzade Kebab & Bakehouse Melbourne" }],
  },
};

const hoursData = [
  { days: "Monday", hours: "Closed" },
  { days: "Tuesday – Friday", hours: "9:00 am – 3:30 pm" },
  { days: "Saturday", hours: "10:00 am – 3:30 pm" },
  { days: "Sunday", hours: "10:00 am – 3:30 pm" },
];

const tips = [
  {
    icon: Clock,
    title: "Best Times to Call",
    tip: "For the quickest service, call before peak hours (before 6:30 pm on weekdays, before 7:00 pm on weekends).",
  },
  {
    icon: Star,
    title: "Most Popular Items",
    tip: "Our Sehzade Mixed Grill, Lahmacun, and Kunefe are bestsellers — give them a try if you haven't already!",
  },
  {
    icon: AlertCircle,
    title: "Ordering Tips",
    tip: "Have your order ready before calling to speed things up. Large group orders may need 20–30 minutes notice.",
  },
];


export default function OrderPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: BUSINESS_INFO.url },
    { name: "Order", url: `${BUSINESS_INFO.url}/order` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      {/* Hero */}
      <section
        className="relative pt-36 pb-20 bg-crimson overflow-hidden"
        aria-label="Order page hero"
      >
        <div
          className="absolute inset-0 opacity-8"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z' fill='none' stroke='%23C9A84C' stroke-width='0.5'/%3E%3C/svg%3E")`,
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-4">
            Order Your Feast
          </span>
          <h1 className="font-playfair text-5xl sm:text-6xl font-bold text-white mb-5">
            Call to Order
          </h1>
          <p className="text-white/65 text-lg max-w-xl mx-auto mb-10">
            Ready for an authentic Turkish feast? Call us to order, or get it
            delivered via Uber Eats.
          </p>

          {/* BIG phone number */}
          <a
            href="tel:+61393088240"
            className="inline-flex items-center gap-4 group"
            aria-label="Call us now at (03) 9308 8240"
          >
            <div className="w-16 h-16 rounded-full bg-gold/20 border-2 border-gold/40 flex items-center justify-center group-hover:bg-gold/30 transition-colors shrink-0">
              <Phone
                className="w-7 h-7 text-gold"
                aria-hidden="true"
              />
            </div>
            <span className="font-playfair text-2xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold text-gold group-hover:text-gold-light transition-colors">
              (03) 9308 8240
            </span>
          </a>

          <p className="mt-6 text-white/45 text-sm">
            Call to order · Delivery available via Uber Eats
          </p>
        </div>
      </section>

      {/* Hours & Location */}
      <section
        className="py-20 sm:py-24 bg-cream"
        aria-labelledby="order-hours-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-3">
              When to Order
            </span>
            <h2
              id="order-hours-heading"
              className="font-playfair text-4xl sm:text-5xl font-bold text-dark"
            >
              Hours &amp; Location
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Hours table */}
            <div>
              <h3 className="font-playfair text-2xl font-bold text-dark mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-crimson" aria-hidden="true" />
                Opening Hours
              </h3>
              <div className="overflow-hidden rounded-2xl border border-gold/20 bg-white shadow-sm">
                <table
                  className="w-full text-sm"
                  aria-label="Opening hours"
                >
                  <thead>
                    <tr className="bg-crimson/5 border-b border-gold/15">
                      <th className="text-left px-5 py-3 text-xs font-semibold text-dark uppercase tracking-wide">
                        Days
                      </th>
                      <th className="text-right px-5 py-3 text-xs font-semibold text-dark uppercase tracking-wide">
                        Hours
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold/10">
                    {hoursData.map(({ days, hours }) => (
                      <tr
                        key={days}
                        className="hover:bg-cream/80 transition-colors"
                      >
                        <td className="px-5 py-4 font-medium text-dark text-sm">
                          {days}
                        </td>
                        <td className={`px-5 py-4 text-right text-sm font-medium ${hours === "Closed" ? "text-crimson" : "text-warm-gray"}`}>
                          {hours}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Location & pickup info */}
            <div className="space-y-5">
              <h3 className="font-playfair text-2xl font-bold text-dark flex items-center gap-2">
                <MapPin className="w-5 h-5 text-crimson" aria-hidden="true" />
                Pickup Location
              </h3>

              <address className="not-italic">
                <div className="p-6 bg-white rounded-2xl border border-gold/20 shadow-sm">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center shrink-0">
                      <MapPin
                        className="w-5 h-5 text-crimson"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-dark mb-0.5">
                        Sehzade Turkish Cuisine
                      </p>
                      <p className="text-warm-gray text-sm">
                        U1/2122 Hume Hwy, Campbellfield VIC 3061
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 border-t border-gold/10 pt-5">
                    <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center shrink-0">
                      <Phone
                        className="w-5 h-5 text-crimson"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-warm-gray text-xs mb-0.5">
                        Phone orders only
                      </p>
                      <a
                        href="tel:+61393088240"
                        className="text-crimson font-bold text-lg hover:text-crimson-light transition-colors"
                      >
                        (03) 9308 8240
                      </a>
                    </div>
                  </div>
                </div>
              </address>

              {/* Delivery notice */}
              <div className="p-5 rounded-xl bg-gold/10 border border-gold/25">
                <p className="text-dark text-sm font-semibold mb-1">
                  We Deliver Too!
                </p>
                <p className="text-warm-gray text-sm">
                  Can&apos;t make it in? Order through Uber Eats and get your favourite dishes delivered straight to your door.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Platforms */}
      <section className="py-16 bg-white border-y border-gold/15" aria-labelledby="delivery-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-3">
            Also Available On
          </span>
          <h2
            id="delivery-heading"
            className="font-playfair text-3xl sm:text-4xl font-bold text-dark mb-3"
          >
            Order via Delivery Apps
          </h2>
          <p className="text-warm-gray text-sm mb-10 max-w-md mx-auto">
            Find us on your favourite delivery platform and get Şehzade delivered to your door.
          </p>
          <div className="flex items-center justify-center">
            <a
              href="https://www.ubereats.com/au/store/sehzade-kebab-and-bakehouse-campbellfield/v_xibIEOU9OdB3DUSnuTbw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#06C167] text-white font-semibold hover:bg-[#05a857] transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-lg"
              aria-label="Order on Uber Eats (opens in new tab)"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.25 14.25c0 1.519-1.231 2.75-2.75 2.75H9.5A2.75 2.75 0 0 1 6.75 14.25v-5.5h1.5v5.5c0 .69.56 1.25 1.25 1.25h5c.69 0 1.25-.56 1.25-1.25v-5.5h1.5v5.5z"/></svg>
              Order on Uber Eats
            </a>
          </div>
        </div>
      </section>

      {/* Ordering tips */}
      <section
        className="py-20 bg-dark geometric-pattern-dark"
        aria-labelledby="tips-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              id="tips-heading"
              className="font-playfair text-3xl sm:text-4xl font-bold text-white"
            >
              Ordering Tips
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
            {tips.map(({ icon: Icon, title, tip }) => (
              <div
                key={title}
                className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:border-gold/30 transition-all"
                role="listitem"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5">
                  <Icon
                    className="w-5 h-5 text-gold"
                    aria-hidden="true"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-playfair text-lg font-bold text-white mb-3">
                  {title}
                </h3>
                <p className="text-white/55 text-sm leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
