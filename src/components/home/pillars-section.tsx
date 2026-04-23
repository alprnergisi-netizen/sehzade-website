"use client";

import { motion } from "framer-motion";
import { Moon, UtensilsCrossed, Leaf } from "lucide-react";

const pillars = [
  {
    icon: Moon,
    title: "100% Halal",
    description:
      "Every ingredient and preparation method meets strict halal standards. We are fully certified, so you can dine with complete confidence.",
    accent: "Certified & Trusted",
  },
  {
    icon: UtensilsCrossed,
    title: "Authentic Recipes",
    description:
      "Our chefs bring traditional recipes passed down through generations — the same flavours enjoyed in Istanbul's finest eateries.",
    accent: "Generations of Tradition",
  },
  {
    icon: Leaf,
    title: "Fresh Daily",
    description:
      "We source the finest local produce and prepare everything fresh each day. From our breads to our mezze, quality is never compromised.",
    accent: "Made Fresh Every Day",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as number[] },
  },
};

export function PillarsSection() {
  return (
    <section
      className="py-20 sm:py-28 bg-cream geometric-pattern"
      aria-labelledby="pillars-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-3">
            Why Choose Sehzade
          </span>
          <h2
            id="pillars-heading"
            className="font-playfair text-4xl sm:text-5xl font-bold text-dark"
          >
            Our Promise to You
          </h2>
        </div>

        {/* Pillars grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          role="list"
        >
          {pillars.map(({ icon: Icon, title, description, accent }) => (
            <motion.article
              key={title}
              variants={cardVariants}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gold/10 group"
              role="listitem"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-crimson/8 flex items-center justify-center mb-6 group-hover:bg-crimson/15 transition-colors duration-300">
                <Icon
                  className="w-7 h-7 text-crimson"
                  aria-hidden="true"
                  strokeWidth={1.5}
                />
              </div>

              {/* Accent label */}
              <span className="inline-block text-gold text-xs font-semibold tracking-widest uppercase mb-3">
                {accent}
              </span>

              {/* Title */}
              <h3 className="font-playfair text-2xl font-bold text-dark mb-3">
                {title}
              </h3>

              {/* Description */}
              <p className="text-warm-gray text-sm leading-relaxed">
                {description}
              </p>

              {/* Gold accent line */}
              <div className="mt-6 h-0.5 w-10 bg-gold rounded-full group-hover:w-20 transition-all duration-500" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
