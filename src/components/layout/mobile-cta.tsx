"use client";

import { Phone } from "lucide-react";

export function MobileCta() {
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 sm:hidden" aria-label="Quick call button">
      <a
        href="tel:+61393088240"
        className="flex items-center gap-3 px-6 py-3.5 rounded-full bg-crimson text-white font-semibold text-sm shadow-xl shadow-crimson/40 hover:bg-crimson-light active:scale-95 transition-all duration-150"
        aria-label="Call us at (03) 9308 8240"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>(03) 9308 8240</span>
      </a>
    </div>
  );
}
