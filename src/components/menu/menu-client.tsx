"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import Image from "next/image";
import { Search, X, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";
import { type MenuSection } from "@/lib/menu-data";

interface MenuClientProps {
  sections: MenuSection[];
}

function formatPrice(price: number | null, priceNote?: string): string {
  if (price === null) return "Ask us";
  const base = `$${price % 1 === 0 ? price.toFixed(0) : price.toFixed(2)}`;
  return priceNote ? `${base} ${priceNote}` : base;
}

// All available food photos to scatter decoratively
const decorativePhotos = [
  { src: "/mixed-grill.jpg", label: "Sehzade Mixed Grill" },
  { src: "/adana-meal.jpg", label: "Adana Meal" },
  { src: "/veggie-meal.jpg", label: "Veggie Meal" },
  { src: "/chicken-doner.jpg", label: "Chicken Doner" },
  { src: "/beyti.jpg", label: "Beyti" },
  { src: "/manti.jpg", label: "Manti" },
  { src: "/cheese-gozleme.jpg", label: "Cheese Gozleme" },
  { src: "/etli-pide.jpg", label: "Etli Pide" },
  { src: "/lahmacun.jpg", label: "Lahmacun" },
  { src: "/sucuklu-pide.jpg", label: "Sucuklu Pide" },
  { src: "/samsun-pide.jpg", label: "Samsun Pide" },
  { src: "/adana-lahmacun.jpg", label: "Adana Lahmacun" },
  { src: "/kunefe.jpg", label: "Kunefe" },
];

// Slice photos linearly — no wrapping, no repeats
function getPhotoRow(index: number): typeof decorativePhotos {
  const start = index * 3;
  return decorativePhotos.slice(start, start + 3);
}

export function MenuClient({ sections }: MenuClientProps) {
  const [activeSection, setActiveSection] = useState<string>(
    sections[0]?.id ?? ""
  );
  const [vegOnly, setVegOnly] = useState(false);
  const [search, setSearch] = useState("");
  const navRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Filter sections by veg + search
  const filteredSections = useMemo(() => {
    const q = search.trim().toLowerCase();
    const vegTerms = ["veg", "veggie", "vegetarian", "plant"];
    const isVegSearch = vegTerms.some((term) => term.startsWith(q) || q.startsWith(term)) && q.length >= 2;

    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => {
          if (vegOnly && !item.vegetarian) return false;
          if (q) {
            if (isVegSearch) return item.vegetarian ?? false;
            return (
              item.name.toLowerCase().includes(q) ||
              (item.description?.toLowerCase().includes(q) ?? false)
            );
          }
          return true;
        }),
      }))
      .filter((section) => section.items.length > 0);
  }, [sections, vegOnly, search]);

  const vegCount = useMemo(
    () =>
      sections.reduce(
        (acc, s) => acc + s.items.filter((i) => i.vegetarian).length,
        0
      ),
    [sections]
  );

  // Observe sections for active state
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute("data-section-id");
          if (id) setActiveSection(id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    sectionRefs.current.forEach((el) => {
      observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = sectionRefs.current.get(id);
    if (el) {
      const offset = 160;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  // Scroll active pill into view — only moves the nav strip, not the page
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const btn = nav.querySelector<HTMLButtonElement>(
      `[data-nav-id="${activeSection}"]`
    );
    if (btn) {
      const navLeft = nav.getBoundingClientRect().left;
      const btnLeft = btn.getBoundingClientRect().left;
      const center = nav.scrollLeft + (btnLeft - navLeft) - nav.clientWidth / 2 + btn.clientWidth / 2;
      nav.scrollTo({ left: center, behavior: "smooth" });
    }
  }, [activeSection]);

  return (
    <div>
      {/* Category nav */}
      <div
        className="bg-white border-b border-gray-100 shadow-sm"
        role="navigation"
        aria-label="Menu categories"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-stretch">
            {/* Category tabs — scrollable */}
            <div
              ref={navRef}
              className="flex items-stretch overflow-x-auto scrollbar-none flex-1"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {sections.map((section) => (
                <button
                  key={section.id}
                  data-nav-id={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={cn(
                    "shrink-0 px-5 py-4 min-h-12 text-sm font-semibold tracking-wide transition-all duration-200 whitespace-nowrap border-b-2 flex items-center",
                    activeSection === section.id
                      ? "text-crimson border-crimson"
                      : "text-dark/50 border-transparent hover:text-dark hover:border-gray-200"
                  )}
                  aria-pressed={activeSection === section.id}
                  aria-label={`Jump to ${section.name}`}
                >
                  {section.name}
                </button>
              ))}
            </div>

            {/* Divider */}
            <div className="w-px my-3 bg-gray-200 shrink-0" />

            {/* Veg filter */}
            <div className="flex items-center px-4">
              <button
                onClick={() => setVegOnly((v) => !v)}
                className={cn(
                  "shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-200",
                  vegOnly
                    ? "bg-green-600 text-white"
                    : "text-green-700 border border-green-200 hover:border-green-400"
                )}
                aria-pressed={vegOnly}
                aria-label={`${vegOnly ? "Show all items" : "Show vegetarian items only"} (${vegCount} vegetarian items)`}
              >
                <Leaf className="w-3 h-3" aria-hidden="true" />
                Veg
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="border-t border-gray-100 px-4 sm:px-6 lg:px-8 py-3">
          <div className="max-w-7xl mx-auto">
            <div className="relative w-full sm:max-w-sm">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes…"
                className="w-full pl-9 pr-8 py-2 rounded-full bg-gray-50 border border-gray-200 text-sm text-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-crimson/20 focus:border-crimson/40 transition-all"
                aria-label="Search menu items"
              />
              {search && (
                <button
                  onClick={() => {
                    setSearch("");
                    searchInputRef.current?.focus();
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Menu sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {filteredSections.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-warm-gray text-lg font-medium mb-2">No items found</p>
            <p className="text-warm-gray/60 text-sm">
              Try a different search term{vegOnly ? " or turn off Veg Only" : ""}.
            </p>
          </div>
        ) : (
          filteredSections.map((section, sectionIndex) => (
            <div key={section.id}>
              {/* Decorative photo strip — scattered every section */}
              {!search && !vegOnly && (
                <div className="grid grid-cols-3 gap-3 mb-10 mt-4">
                  {getPhotoRow(sectionIndex).map((photo) => (
                    <div
                      key={`${section.id}-${photo.src}`}
                      className="relative rounded-xl overflow-hidden aspect-[4/3] group"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.label}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 33vw, 25vw"
                      />
                      {/* Label overlay */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-2">
                        <p className="text-white text-xs font-semibold tracking-wide truncate">
                          {photo.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <section
                id={`section-${section.id}`}
                data-section-id={section.id}
                ref={(el) => {
                  if (el) sectionRefs.current.set(section.id, el);
                  else sectionRefs.current.delete(section.id);
                }}
                aria-labelledby={`section-heading-${section.id}`}
                className="mb-14"
              >
                {/* Section header */}
                <div className="flex items-center gap-5 mb-2">
                  <div className="w-12 h-12 rounded-2xl bg-crimson flex items-center justify-center text-2xl shrink-0 shadow-md">
                    <span aria-hidden="true">{section.emoji}</span>
                  </div>
                  <div>
                    <h2
                      id={`section-heading-${section.id}`}
                      className="font-playfair text-3xl sm:text-4xl font-bold text-dark"
                    >
                      {section.name}
                    </h2>
                    <div className="h-0.5 w-16 bg-gold rounded-full mt-2" />
                  </div>
                </div>
                {section.note && (
                  <p className="text-warm-gray text-sm italic mb-5 ml-17 pl-1">{section.note}</p>
                )}

                {/* Classical menu items list */}
                <div
                  className="divide-y divide-gray-100"
                  role="list"
                  aria-label={`${section.name} items`}
                >
                  {section.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between gap-4 py-4 group"
                      role="listitem"
                    >
                      <div className="flex-1 min-w-0">
                        {/* Name row */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-playfair text-lg font-bold text-dark group-hover:text-crimson transition-colors">
                            {item.name}
                          </h3>
                          {item.badge && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold text-dark text-[10px] font-bold tracking-wide uppercase">
                              ⭐ {item.badge}
                            </span>
                          )}
                          {item.vegetarian && (
                            <span
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-[10px] font-bold tracking-wide uppercase"
                              aria-label="Vegetarian"
                            >
                              <Leaf className="w-2.5 h-2.5" aria-hidden="true" />
                              Veg
                            </span>
                          )}
                        </div>
                        {/* Options */}
                        {item.options && (
                          <p className="text-warm-gray text-sm mt-0.5">
                            {item.options.join(" · ")}
                          </p>
                        )}
                        {/* Description */}
                        {item.description && (
                          <p className="text-warm-gray text-sm leading-relaxed mt-1">
                            {item.description}
                          </p>
                        )}
                      </div>
                      {/* Price — pinned right */}
                      <span className="shrink-0 font-playfair text-lg font-bold text-gold">
                        {formatPrice(item.price, item.priceNote)}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
