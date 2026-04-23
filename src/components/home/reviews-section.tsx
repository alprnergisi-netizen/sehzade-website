"use client";

import { motion } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";

const reviews = [
  {
    name: "Aisha M.",
    rating: 5,
    text: "Absolutely incredible food! The Sehzade Mixed Grill is the best I've had outside of Istanbul. Generous portions, fresh ingredients, and the staff are so welcoming. Will be back weekly!",
    date: "March 2025",
  },
  {
    name: "James T.",
    rating: 5,
    text: "The Kunefe dessert alone is worth the drive to Campbellfield. Perfectly crispy on the outside, warm stretchy cheese inside. Lahmacun is also fantastic — thin, crispy and full of flavour.",
    date: "February 2025",
  },
  {
    name: "Fatima K.",
    rating: 5,
    text: "As a Muslim family, we're so grateful for a fully Halal restaurant that doesn't compromise on quality. Iskender was rich, tender and authentic. The kids loved everything on the menu.",
    date: "January 2025",
  },
  {
    name: "David L.",
    rating: 5,
    text: "Stumbled across this gem on the way to work. The pide was freshly baked and loaded with toppings — better than anything I've had in the CBD. Friendly service and great value for money.",
    date: "December 2024",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as number[] },
  },
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-gold text-gold" aria-hidden="true" />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section
      className="py-20 sm:py-28 bg-cream"
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-3">
            What Our Guests Say
          </span>
          <h2
            id="reviews-heading"
            className="font-playfair text-4xl sm:text-5xl font-bold text-dark"
          >
            Loved by Melbourne
          </h2>
          {/* Aggregate rating */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" aria-hidden="true" />
              ))}
            </div>
            <span className="text-dark font-bold text-lg">4.4</span>
            <span className="text-warm-gray text-sm">· Based on Google Reviews</span>
          </div>
        </div>

        {/* Review cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          role="list"
          aria-label="Customer reviews"
        >
          {reviews.map((review) => (
            <motion.article
              key={review.name}
              variants={cardVariants}
              className="bg-white rounded-2xl p-6 border border-gold/15 shadow-sm hover:shadow-md hover:border-gold/30 transition-all flex flex-col"
              role="listitem"
            >
              <StarRating rating={review.rating} />
              <blockquote className="mt-4 flex-1">
                <p className="text-warm-gray text-sm leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
              </blockquote>
              <footer className="mt-5 pt-4 border-t border-gold/10 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-dark text-sm">{review.name}</p>
                  <p className="text-warm-gray text-xs">{review.date}</p>
                </div>
                {/* Google G logo */}
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
              </footer>
            </motion.article>
          ))}
        </motion.div>

        {/* Google Reviews CTA */}
        <div className="text-center">
          <a
            href="https://www.google.com/maps/search/Sehzade+Turkish+Cuisine+Campbellfield"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-dark text-white font-semibold hover:bg-dark/80 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            aria-label="Read all our reviews on Google (opens in new tab)"
          >
            Read All Reviews on Google
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
