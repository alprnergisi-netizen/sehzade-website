import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Our Menu" },
  { href: "/order", label: "Order Now" },
  { href: "/careers", label: "Contact" },
];

const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday – Friday", time: "9:00 am – 3:30 pm" },
  { day: "Saturday", time: "10:00 am – 3:30 pm" },
  { day: "Sunday", time: "10:00 am – 3:30 pm" },
];

export function Footer() {
  return (
    <footer
      className="bg-crimson text-white"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Image
                src="/logo.png"
                alt="Şehzade Kebab & Bakehouse"
                width={140}
                height={56}
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="text-white/75 text-sm leading-relaxed mb-6">
              Bringing the rich flavours of Istanbul to Melbourne. Every dish
              crafted with tradition, passion, and the finest halal ingredients.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/sehzadekb"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold/20 flex items-center justify-center transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-4 h-4 text-gold" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-lg font-semibold text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3" role="list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 hover:text-gold text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-playfair text-lg font-semibold text-white mb-5 flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold" aria-hidden="true" />
              Opening Hours
            </h3>
            <ul className="space-y-3" role="list">
              {hours.map(({ day, time }) => (
                <li key={day} className="flex flex-col gap-0.5">
                  <span className="text-white text-xs font-semibold uppercase tracking-wide">
                    {day}
                  </span>
                  <span className="text-white/75 text-sm">{time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-playfair text-lg font-semibold text-white mb-5">
              Contact Us
            </h3>
            <address className="not-italic space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-gold mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-white/75 text-sm">U1/2122 Hume Hwy</p>
                  <p className="text-white/75 text-sm">Campbellfield VIC 3061</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  className="w-4 h-4 text-gold shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="tel:+61393088240"
                  className="text-white/75 hover:text-gold text-sm transition-colors"
                >
                  (03) 9308 8240
                </a>
              </div>
            </address>
            <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30">
              <span className="text-gold text-xs font-semibold tracking-wide">
                100% HALAL CERTIFIED
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-xs">
            &copy; {new Date().getFullYear()} Şehzade Kebab &amp; Bakehouse. All
            rights reserved.
          </p>
          <p className="text-white/60 text-xs">
            Kebab &amp; Bakehouse · Campbellfield, Melbourne
          </p>
        </div>
      </div>
    </footer>
  );
}
