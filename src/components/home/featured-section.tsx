"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const featuredDishes = [
  {
    name: "Sehzade Mixed Grill",
    description:
      "Chops, chicken wings, lamb shish, chicken shish & Adana served with salad, rice and dips",
    price: 38.0,
    emoji: "🥩",
    image: "/mixed-grill.jpg",
    gradient: "from-crimson/80 to-dark",
    badge: "Chef's Pride",
  },
  {
    name: "Lahmacun",
    description:
      "Crisp Turkish flatbread topped with minced meat blended with fresh vegetables and spices",
    price: 9.0,
    emoji: "🫓",
    image: "/lahmacun.jpg",
    gradient: "from-amber-800/80 to-dark",
    badge: "No. 1 Most Liked",
  },
  {
    name: "Kunefe",
    description:
      "Golden pastry with warm stretchy cheese, drenched in rose syrup and served with ice-cream",
    price: 18.0,
    emoji: "🍯",
    image: "/kunefe.jpg",
    gradient: "from-yellow-800/70 to-dark",
    badge: "Must Try",
  },
  {
    name: "Sehzade Etli Pide",
    description:
      "Boat-shaped Turkish flatbread filled with seasoned minced meat and fresh vegetables",
    price: 19.0,
    emoji: "🫓",
    image: "/etli-pide.jpg",
    gradient: "from-red-900/80 to-dark",
    badge: "House Classic",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as number[] },
  },
};

export function FeaturedSection() {
  return (
    <section
      className="py-20 sm:py-28 bg-dark geometric-pattern-dark"
      aria-labelledby="featured-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-3">
              From Our Kitchen
            </span>
            <h2
              id="featured-heading"
              className="font-playfair text-4xl sm:text-5xl font-bold text-white"
            >
              House Favourites
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-light text-sm font-medium transition-colors group shrink-0"
          >
            View Full Menu
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          role="list"
          aria-label="Featured dishes"
        >
          {featuredDishes.map((dish) => (
            <motion.article
              key={dish.name}
              variants={cardVariants}
              className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-gold/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40"
              role="listitem"
            >
              {/* Visual card top */}
              <div
                className={`relative h-32 sm:h-40 lg:h-44 bg-gradient-to-br ${dish.gradient} flex items-center justify-center overflow-hidden`}
              >
                {dish.image ? (
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                ) : (
                  <>
                    <div
                      className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0 L40 20 L20 40 L0 20 Z' fill='none' stroke='%23C9A84C' stroke-width='0.5'/%3E%3C/svg%3E")`,
                      }}
                      aria-hidden="true"
                    />
                    <span className="text-6xl drop-shadow-lg" aria-hidden="true">
                      {dish.emoji}
                    </span>
                  </>
                )}

                {/* Badge */}
                <div className="absolute top-3 right-3 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-gold/90 text-dark text-[10px] font-bold tracking-wide uppercase">
                    {dish.badge}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                <h3 className="font-playfair text-lg font-bold text-white mb-2 leading-snug">
                  {dish.name}
                </h3>
                <p className="text-white/55 text-xs leading-relaxed mb-4">
                  {dish.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gold text-xl font-bold">
                    ${dish.price.toFixed(2)}
                  </span>
                  <Link
                    href="/order"
                    className="text-xs text-white/50 hover:text-gold transition-colors font-medium"
                    aria-label={`Order ${dish.name}`}
                  >
                    Order →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
