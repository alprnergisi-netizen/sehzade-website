import { Clock, MapPin, Phone } from "lucide-react";

const hoursData = [
  { days: "Monday", hours: "Closed" },
  { days: "Tuesday – Friday", hours: "9:00 am – 3:30 pm" },
  { days: "Saturday", hours: "10:00 am – 3:30 pm" },
  { days: "Sunday", hours: "10:00 am – 3:30 pm" },
];

export function LocationSection() {
  return (
    <section
      className="py-20 sm:py-28 bg-cream"
      aria-labelledby="location-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-3">
            Visit Us
          </span>
          <h2
            id="location-heading"
            className="font-playfair text-4xl sm:text-5xl font-bold text-dark"
          >
            Find Us in Campbellfield
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
          {/* Left — Info */}
          <div className="space-y-10">
            {/* Hours */}
            <div>
              <h3 className="font-playfair text-2xl font-bold text-dark mb-6 flex items-center gap-3">
                <Clock className="w-5 h-5 text-crimson" aria-hidden="true" />
                Opening Hours
              </h3>
              <div className="overflow-hidden rounded-xl border border-gold/20 bg-white shadow-sm">
                <table className="w-full text-sm" aria-label="Opening hours">
                  <thead>
                    <tr className="bg-crimson/5 border-b border-gold/15">
                      <th className="text-left px-5 py-3 font-semibold text-dark text-xs uppercase tracking-wide">
                        Days
                      </th>
                      <th className="text-right px-5 py-3 font-semibold text-dark text-xs uppercase tracking-wide">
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
                        <td className="px-5 py-3.5 font-medium text-dark">
                          {days}
                        </td>
                        <td className={`px-5 py-3.5 text-right font-medium ${hours === "Closed" ? "text-crimson" : "text-warm-gray"}`}>
                          {hours}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Contact details */}
            <address className="not-italic space-y-4">
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gold/15 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center shrink-0">
                  <MapPin
                    className="w-5 h-5 text-crimson"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-semibold text-dark text-sm mb-0.5">
                    Our Location
                  </p>
                  <p className="text-warm-gray text-sm">
                    U1/2122 Hume Hwy, Campbellfield VIC 3061
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gold/15 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center shrink-0">
                  <Phone
                    className="w-5 h-5 text-crimson"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-semibold text-dark text-sm mb-0.5">
                    Reservations &amp; Orders
                  </p>
                  <a
                    href="tel:+61393088240"
                    className="text-crimson text-sm font-medium hover:text-crimson-light transition-colors"
                  >
                    (03) 9308 8240
                  </a>
                </div>
              </div>
            </address>
          </div>

          {/* Right — Google Maps embed */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-crimson/20 shadow-xl min-h-[300px] sm:min-h-[400px]">
            <iframe
              title="Sehzade Turkish Cuisine location map"
              aria-label="Google Map showing Sehzade Turkish Cuisine at U1/2122 Hume Hwy, Campbellfield VIC 3061"
              src="https://maps.google.com/maps?q=U1%2F2122+Hume+Hwy+Campbellfield+VIC+3061&output=embed&z=15"
              width="100%"
              height="100%"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
