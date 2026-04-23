import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { blogPosts, formatDate } from "@/lib/blog-data";
import { BUSINESS_INFO, generateBreadcrumbSchema } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Turkish Food Journal — Recipes, Culture & Stories",
  description:
    "Explore the history, culture and craft behind authentic Turkish food — from the origins of the kebab to thousand-year-old street food traditions. Stories from Şehzade Kebab & Bakehouse, Melbourne.",
  keywords: [
    "Turkish food history",
    "what is lahmacun",
    "what is pide",
    "what is kunefe",
    "Turkish kebab history",
    "Ottoman cuisine",
    "Turkish food culture Melbourne",
    "Turkish food guide",
    "halal food Melbourne",
    "authentic Turkish recipes",
    "Turkish street food",
    "Turkish breakfast guide",
  ],
  alternates: { canonical: `${BUSINESS_INFO.url}/blog` },
  openGraph: {
    title: "Turkish Food Journal — Şehzade Kebab & Bakehouse",
    description:
      "Centuries of Ottoman culinary tradition, explored through the dishes we cook every day. Stories from Melbourne's most authentic Turkish kitchen.",
    url: `${BUSINESS_INFO.url}/blog`,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Şehzade Kebab & Bakehouse — Turkish Food Journal",
      },
    ],
  },
};

const categories = [...new Set(blogPosts.map((p) => p.category))];

export default function BlogPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: BUSINESS_INFO.url },
    { name: "Blog", url: `${BUSINESS_INFO.url}/blog` },
  ]);

  const [featured, ...rest] = blogPosts;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section
        className="relative pt-36 pb-20 bg-crimson overflow-hidden"
        aria-label="Blog hero"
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
            Food Guides &amp; News
          </span>
          <h1 className="font-playfair text-5xl sm:text-6xl font-bold text-white mb-5">
            The Şehzade Blog
          </h1>
          <p className="text-white/65 text-lg max-w-2xl mx-auto">
            Stories, guides, and everything you need to know about Turkish
            cuisine, halal food, and dining in Melbourne.
          </p>
        </div>
      </section>

      <div className="bg-cream min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

          {/* Featured post */}
          <div className="mb-14">
            <span className="inline-block text-gold text-xs font-semibold tracking-widest uppercase mb-6">
              Latest Post
            </span>
            <Link
              href={`/blog/${featured.slug}`}
              className="group block bg-white rounded-2xl border border-gold/15 overflow-hidden hover:shadow-xl hover:border-gold/30 transition-all duration-300"
              aria-label={`Read: ${featured.title}`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Colour band */}
                <div className="bg-crimson min-h-[220px] sm:min-h-[260px] lg:min-h-[320px] flex items-center justify-center p-8 sm:p-10">
                  <div className="text-center">
                    <span className="inline-block px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold tracking-wide mb-4">
                      {featured.category}
                    </span>
                    <p className="font-playfair text-3xl sm:text-4xl font-bold text-white leading-tight">
                      {featured.title}
                    </p>
                  </div>
                </div>
                {/* Content */}
                <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-warm-gray text-xs mb-4">
                    <span>{formatDate(featured.publishedAt)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {featured.readTime}
                    </span>
                  </div>
                  <p className="text-warm-gray text-sm leading-relaxed mb-6">
                    {featured.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-crimson font-semibold text-sm group-hover:gap-3 transition-all">
                    Read Article
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Rest of posts */}
          <div>
            <span className="inline-block text-gold text-xs font-semibold tracking-widest uppercase mb-6">
              All Articles
            </span>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              role="list"
              aria-label="Blog posts"
            >
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block bg-white rounded-2xl border border-gold/15 overflow-hidden hover:shadow-lg hover:border-gold/30 transition-all duration-300"
                  role="listitem"
                  aria-label={`Read: ${post.title}`}
                >
                  {/* Category bar */}
                  <div className="bg-crimson px-6 py-4">
                    <span className="text-gold text-xs font-semibold tracking-wide uppercase">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-warm-gray text-xs mb-3">
                      <span>{formatDate(post.publishedAt)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="font-playfair text-lg font-bold text-dark mb-3 leading-snug group-hover:text-crimson transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-warm-gray text-sm leading-relaxed mb-5 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-crimson font-semibold text-xs group-hover:gap-2.5 transition-all">
                      Read More
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
