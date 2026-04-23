import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, ArrowLeft, ArrowRight } from "lucide-react";
import {
  blogPosts,
  getBlogPost,
  formatDate,
  type ContentBlock,
} from "@/lib/blog-data";
import { BUSINESS_INFO, generateBreadcrumbSchema } from "@/lib/seo-metadata";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} | Şehzade Kebab & Bakehouse`,
    description: post.description,
    alternates: {
      canonical: `${BUSINESS_INFO.url}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${BUSINESS_INFO.url}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      authors: ["Şehzade Kebab & Bakehouse"],
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

function renderBlock(block: ContentBlock, index: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={index}
          className="font-playfair text-2xl sm:text-3xl font-bold text-dark mt-10 mb-4"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          key={index}
          className="font-playfair text-xl font-bold text-dark mt-7 mb-3"
        >
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p key={index} className="text-warm-gray leading-relaxed mb-5">
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul key={index} className="space-y-2 mb-6 pl-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-warm-gray text-sm leading-relaxed">
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      );
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const prev = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const next =
    currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: BUSINESS_INFO.url },
    { name: "Blog", url: `${BUSINESS_INFO.url}/blog` },
    { name: post.title, url: `${BUSINESS_INFO.url}/blog/${post.slug}` },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: BUSINESS_INFO.name,
      url: BUSINESS_INFO.url,
    },
    publisher: {
      "@type": "Organization",
      name: BUSINESS_INFO.name,
      url: BUSINESS_INFO.url,
    },
    url: `${BUSINESS_INFO.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, articleSchema]),
        }}
      />

      {/* Hero */}
      <section
        className="relative pt-36 pb-16 bg-crimson overflow-hidden"
        aria-label="Blog post hero"
      >
        <div
          className="absolute inset-0 opacity-8"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z' fill='none' stroke='%23C9A84C' stroke-width='0.5'/%3E%3C/svg%3E")`,
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-gold/70 hover:text-gold text-sm font-medium mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Articles
          </Link>
          <div className="mb-5">
            <span className="inline-block px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold tracking-wide">
              {post.category}
            </span>
          </div>
          <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-4 text-white/50 text-sm">
            <span>{formatDate(post.publishedAt)}</span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <div className="bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <article aria-label={post.title}>
            {/* Intro / excerpt */}
            <p className="text-lg text-dark font-medium leading-relaxed mb-8 pb-8 border-b border-gold/20">
              {post.excerpt}
            </p>

            {/* Body blocks */}
            <div>{post.content.map((block, i) => renderBlock(block, i))}</div>
          </article>

          {/* CTA */}
          <div className="mt-14 p-8 rounded-2xl bg-crimson text-center">
            <p className="font-playfair text-2xl font-bold text-white mb-2">
              Ready to Taste the Real Thing?
            </p>
            <p className="text-white/65 text-sm mb-6">
              Visit Şehzade Kebab &amp; Bakehouse in Campbellfield or order
              online via Uber Eats.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/order"
                className="px-6 py-3 rounded-full bg-gold text-dark font-semibold text-sm hover:bg-gold-light transition-colors"
              >
                Order Now
              </Link>
              <Link
                href="/menu"
                className="px-6 py-3 rounded-full border border-white/40 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                View Menu
              </Link>
            </div>
          </div>

          {/* Prev / Next nav */}
          {(prev || next) && (
            <nav
              className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4"
              aria-label="Blog post navigation"
            >
              {prev ? (
                <Link
                  href={`/blog/${prev.slug}`}
                  className="group flex flex-col gap-1 p-5 rounded-xl border border-gold/20 hover:border-gold/40 hover:shadow-md bg-white transition-all"
                  aria-label={`Previous post: ${prev.title}`}
                >
                  <span className="flex items-center gap-1.5 text-warm-gray text-xs font-semibold uppercase tracking-wide group-hover:text-crimson transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Previous
                  </span>
                  <span className="font-playfair text-sm font-bold text-dark leading-snug">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
              {next ? (
                <Link
                  href={`/blog/${next.slug}`}
                  className="group flex flex-col gap-1 p-5 rounded-xl border border-gold/20 hover:border-gold/40 hover:shadow-md bg-white transition-all text-right"
                  aria-label={`Next post: ${next.title}`}
                >
                  <span className="flex items-center justify-end gap-1.5 text-warm-gray text-xs font-semibold uppercase tracking-wide group-hover:text-crimson transition-colors">
                    Next
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-playfair text-sm font-bold text-dark leading-snug">
                    {next.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          )}
        </div>
      </div>
    </>
  );
}
