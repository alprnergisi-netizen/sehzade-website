import type { Metadata } from "next";
import { Phone, Mail, MapPin, UtensilsCrossed, Calendar, Users, Package } from "lucide-react";
import { BUSINESS_INFO, generateBreadcrumbSchema } from "@/lib/seo-metadata";
import { LeadsForm } from "@/components/careers/leads-form";

export const metadata: Metadata = {
  title: "Catering, Group Bookings & Enquiries",
  description:
    "Corporate catering, group bookings, private events & general enquiries — Şehzade Kebab & Bakehouse delivers Melbourne's finest authentic Turkish feast to your door or venue. 100% Halal.",
  keywords: [
    "Turkish catering Melbourne",
    "halal catering Melbourne",
    "halal corporate catering Melbourne",
    "Turkish food corporate events Melbourne",
    "Turkish restaurant group booking Melbourne",
    "private event catering Melbourne halal",
    "Turkish wedding catering Melbourne",
    "Sehzade catering enquiry",
    "best halal catering Melbourne",
  ],
  alternates: { canonical: `${BUSINESS_INFO.url}/careers` },
  openGraph: {
    title: "Catering & Group Bookings — Şehzade Kebab & Bakehouse",
    description:
      "Melbourne's finest Turkish feast delivered to your event. Corporate catering, group bookings & private dining — all 100% Halal.",
    url: `${BUSINESS_INFO.url}/careers`,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Şehzade Kebab & Bakehouse — Catering & Group Bookings Melbourne" }],
  },
};

const services = [
  {
    icon: UtensilsCrossed,
    title: "Event Catering",
    description:
      "Weddings, birthdays, Eid celebrations — we bring authentic Turkish flavours to your special occasion.",
  },
  {
    icon: Users,
    title: "Group Bookings",
    description:
      "Dining with 10 or more? We'll make sure every guest is well fed. Call ahead and we'll have everything ready.",
  },
  {
    icon: Package,
    title: "Corporate Orders",
    description:
      "Bulk orders for office lunches, team events, and corporate functions. 100% Halal certified.",
  },
  {
    icon: Calendar,
    title: "Pre-Orders",
    description:
      "Planning ahead? Pre-order your feast and pick it up at your convenience during trading hours.",
  },
];

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: BUSINESS_INFO.url },
    { name: "Contact", url: `${BUSINESS_INFO.url}/careers` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section
        className="relative pt-36 pb-20 bg-crimson overflow-hidden"
        aria-label="Contact page hero"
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
            Get in Touch
          </span>
          <h1 className="font-playfair text-5xl sm:text-6xl font-bold text-white mb-5">
            Let&apos;s Make It
            <br />
            <span className="text-gold italic">Happen Together</span>
          </h1>
          <p className="text-white/65 text-lg max-w-2xl mx-auto">
            Catering for a big event? Planning a group feast? Or just have a
            question? Fill in the form below and we&apos;ll get back to you
            promptly.
          </p>
        </div>
      </section>

      {/* What we can do */}
      <section
        className="py-20 sm:py-24 bg-cream"
        aria-labelledby="services-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-3">
              How We Can Help
            </span>
            <h2
              id="services-heading"
              className="font-playfair text-4xl sm:text-5xl font-bold text-dark"
            >
              We Cater for Every Occasion
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" role="list">
            {services.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-7 shadow-sm border border-gold/15 hover:shadow-lg hover:border-gold/30 transition-all duration-300 group"
                role="listitem"
              >
                <div className="w-12 h-12 rounded-xl bg-crimson flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <Icon
                    className="w-6 h-6 text-white"
                    aria-hidden="true"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-playfair text-lg font-bold text-dark mb-2">
                  {title}
                </h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead form + contact info */}
      <section
        className="py-20 sm:py-24 bg-white border-t border-gold/15"
        aria-labelledby="form-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
            {/* Form — wider column */}
            <div className="lg:col-span-3">
              <h2
                id="form-heading"
                className="font-playfair text-3xl sm:text-4xl font-bold text-dark mb-2"
              >
                Send Us an Enquiry
              </h2>
              <p className="text-warm-gray text-sm mb-8">
                We typically respond within a few hours during business hours.
              </p>
              <LeadsForm />
            </div>

            {/* Contact info — narrower column */}
            <div className="lg:col-span-2">
              <h3 className="font-playfair text-2xl font-bold text-dark mb-6">
                Or Reach Us Directly
              </h3>

              <div className="space-y-5">
                <a
                  href="tel:+61393088240"
                  className="flex items-start gap-4 p-5 rounded-2xl border border-gold/20 hover:border-gold/40 hover:shadow-md transition-all group"
                  aria-label="Call us at (03) 9308 8240"
                >
                  <div className="w-10 h-10 rounded-lg bg-crimson flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-warm-gray uppercase tracking-wide mb-0.5">
                      Phone
                    </p>
                    <p className="text-dark font-bold text-lg leading-tight">
                      (03) 9308 8240
                    </p>
                    <p className="text-warm-gray text-xs mt-0.5">
                      Tue–Fri 9 am–3:30 pm · Sat–Sun 10 am–3:30 pm
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@sehzade.com.au"
                  className="flex items-start gap-4 p-5 rounded-2xl border border-gold/20 hover:border-gold/40 hover:shadow-md transition-all group"
                  aria-label="Email us at info@sehzade.com.au"
                >
                  <div className="w-10 h-10 rounded-lg bg-crimson flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-warm-gray uppercase tracking-wide mb-0.5">
                      Email
                    </p>
                    <p className="text-dark font-bold leading-tight break-all">
                      info@sehzade.com.au
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-5 rounded-2xl border border-gold/20">
                  <div className="w-10 h-10 rounded-lg bg-crimson flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-warm-gray uppercase tracking-wide mb-0.5">
                      Location
                    </p>
                    <p className="text-dark font-bold leading-tight">
                      U1/2122 Hume Hwy
                    </p>
                    <p className="text-warm-gray text-sm">
                      Campbellfield VIC 3061
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-5 rounded-xl bg-gold/10 border border-gold/25">
                <p className="text-dark text-sm font-semibold mb-1">
                  100% Halal Certified
                </p>
                <p className="text-warm-gray text-xs leading-relaxed">
                  All our food is prepared with 100% Halal certified
                  ingredients — perfect for any event or occasion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
