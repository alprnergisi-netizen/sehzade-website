"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

function CrescentStarDecoration() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle
        cx="100"
        cy="100"
        r="90"
        stroke="#C9A84C"
        strokeWidth="0.5"
        strokeDasharray="4 8"
        opacity="0.4"
      />
      {/* Crescent moon */}
      <path
        d="M100 30 C70 30 46 54 46 84 C46 114 70 138 100 138 C82 138 68 114 68 84 C68 54 82 30 100 30 Z"
        fill="#C9A84C"
        opacity="0.9"
      />
      {/* Star */}
      <polygon
        points="120,68 123,78 133,78 125,85 128,95 120,88 112,95 115,85 107,78 117,78"
        fill="#C9A84C"
        opacity="0.9"
      />
      {/* Inner decorative ring */}
      <circle
        cx="100"
        cy="100"
        r="70"
        stroke="#C9A84C"
        strokeWidth="0.5"
        opacity="0.2"
      />
    </svg>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as number[] },
  },
};

export function HeroSection() {
  return (
    <section
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
      aria-label="Hero — Welcome to Sehzade Turkish Cuisine"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 bg-crimson"
        aria-hidden="true"
      />
      {/* Subtle dark vignette edges */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/30"
        aria-hidden="true"
      />

      {/* Geometric SVG pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23C9A84C' fill-opacity='1'%3E%3Cpath d='M40 0 L80 40 L40 80 L0 40 Z' fill='none' stroke='%23C9A84C' stroke-width='1'/%3E%3Cpath d='M40 14 L66 40 L40 66 L14 40 Z' fill='none' stroke='%23C9A84C' stroke-width='0.5'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 bg-radial-[ellipse_at_center] from-crimson/20 via-transparent to-transparent"
        aria-hidden="true"
      />

      {/* Decorative crescent (large, right side) */}
      <motion.div
        className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-[400px] h-[400px] opacity-20 hidden lg:block"
        initial={{ opacity: 0, x: 60, rotate: -15 }}
        animate={{ opacity: 0.2, x: 0, rotate: 0 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.5 }}
        aria-hidden="true"
      >
        <CrescentStarDecoration />
      </motion.div>

      {/* Decorative crescent (small, left side) */}
      <motion.div
        className="absolute left-[-40px] bottom-1/4 w-[240px] h-[240px] opacity-10 hidden lg:block"
        initial={{ opacity: 0, x: -40, rotate: 15 }}
        animate={{ opacity: 0.1, x: 0, rotate: 0 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.7 }}
        aria-hidden="true"
      >
        <CrescentStarDecoration />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-playfair text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4"
          >
            A Taste of{" "}
            <span className="text-gold italic">Turkiye</span>
            <br />
            in Melbourne
          </motion.h1>

          {/* Location line — subtle, under heading */}
          <motion.div variants={itemVariants} className="mb-8">
            <p className="text-white/40 text-xs font-medium tracking-[0.25em] uppercase">
              Campbellfield, Melbourne
            </p>
          </motion.div>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-white/75 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            From slow-roasted kebabs to freshly baked pides — Şehzade brings
            generations of Ottoman culinary heritage to your table. 100% Halal,
            always fresh, always authentic.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/menu"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gold text-dark font-semibold text-base hover:bg-gold-light transition-all duration-200 shadow-lg hover:shadow-gold/25 hover:shadow-xl hover:-translate-y-0.5"
            >
              View Our Menu
            </Link>
            <Link
              href="/order"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent border-2 border-white/50 text-white font-semibold text-base hover:bg-white/10 hover:border-white transition-all duration-200"
            >
              Order Now
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
