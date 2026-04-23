"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export function CtaBanner() {
  return (
    <section
      className="py-12 sm:py-20 lg:py-28 bg-crimson relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23C9A84C'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z' fill='none' stroke='%23C9A84C' stroke-width='1'/%3E%3Cpath d='M30 12 L48 30 L30 48 L12 30 Z' fill='none' stroke='%23C9A84C' stroke-width='0.5'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Decorative gold circles — hidden on mobile to prevent horizontal scroll */}
      <div
        className="hidden md:block absolute -top-20 -right-20 w-72 h-72 rounded-full border border-gold/20"
        aria-hidden="true"
      />
      <div
        className="hidden md:block absolute -bottom-20 -left-20 w-72 h-72 rounded-full border border-gold/20"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-gold/80 text-sm font-semibold tracking-widest uppercase mb-4">
            Hungry? We&apos;re Ready
          </span>

          <h2
            id="cta-heading"
            className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Ready to Order?
          </h2>

          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            Call us to place your order, or get it delivered via Uber Eats. Your favourite Turkish feast, your way.
          </p>

          {/* Phone number — prominent display */}
          <div className="mb-10">
            <a
              href="tel:+61393088240"
              className="inline-flex items-center gap-3 text-white group"
              aria-label="Call us at (03) 9308 8240"
            >
              <div className="w-12 h-12 rounded-full bg-white/15 border border-white/30 flex items-center justify-center group-hover:bg-white/25 transition-colors">
                <Phone className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="font-playfair text-2xl sm:text-4xl lg:text-5xl font-bold text-white drop-shadow-md group-hover:text-gold transition-colors">
                (03) 9308 8240
              </span>
            </a>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/order"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gold text-dark font-semibold hover:bg-gold-light transition-all duration-200 shadow-lg hover:shadow-gold/30 hover:shadow-xl hover:-translate-y-0.5"
            >
              Call to Order
            </Link>
            <Link
              href="/menu"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent border-2 border-white/40 text-white font-semibold hover:bg-white/10 hover:border-white transition-all duration-200"
            >
              View Full Menu
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
