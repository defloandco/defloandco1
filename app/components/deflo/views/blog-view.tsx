"use client";

/** Blog listing view (`/blog`). Featured post hero with grid of remaining posts. */

import Image from "next/image";
import Link from "next/link";
import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";
import type { BlogRecord } from "@/lib/blog-data";

export default function DefloBlogPage({ posts }: { posts: BlogRecord[] }) {
  const featuredPost = posts.find((post) => post.isFeatured) ?? posts[0];
  const regularPosts = posts.filter((post) => post.slug !== featuredPost?.slug);

  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <DefloNavbar activeHref="/blog" solid />

      <main>
        {/* Page header */}
        <section className="mx-auto max-w-[1200px] px-6 pt-32 pb-16 md:px-10 md:pt-40 md:pb-20">
          <p className="font-nav mb-4 text-[11px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
            Journal
          </p>
          <h1 className="font-display font-thin text-5xl text-[var(--foreground)] md:text-6xl lg:text-7xl">
            Midweek Chronicles
          </h1>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[var(--deflo-text-secondary)]">
            Stories, insights, and inspiration from the world of interior design.
          </p>
        </section>

        {/* Featured post */}
        {featuredPost && (
          <section className="mx-auto max-w-[1200px] px-6 pb-20 md:px-10">
            <Link href={`/blog/${featuredPost.slug}`} className="group block">
              <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
                <div className="overflow-hidden">
                  <Image
                    src={featuredPost.hero.src}
                    alt={featuredPost.hero.alt}
                    width={800}
                    height={600}
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    priority
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div>
                  <p className="font-nav text-[10px] uppercase tracking-[0.2em] text-[var(--deflo-primary)]">
                    Featured
                  </p>
                  <h2 className="font-display mt-3 text-3xl leading-snug text-[var(--foreground)] group-hover:text-[var(--deflo-primary)] md:text-4xl">
                    {featuredPost.title}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-[var(--deflo-text-secondary)]">
                    {featuredPost.excerpt}
                  </p>
                  <p className="font-nav mt-6 text-[10px] uppercase tracking-[0.15em] text-[var(--deflo-text-caption)]">
                    {featuredPost.publishedLabel}
                    {featuredPost.category ? ` — ${featuredPost.category}` : ""}
                  </p>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Divider */}
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <hr className="border-[var(--deflo-rule-light)]" />
        </div>

        {/* Posts grid */}
        <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-10 md:py-24">
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
            {regularPosts.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block"
              >
                <div className="overflow-hidden">
                  <Image
                    src={post.hero.src}
                    alt={post.hero.alt}
                    width={600}
                    height={400}
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    priority={i < 3}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4">
                  <p className="font-nav text-[10px] uppercase tracking-[0.15em] text-[var(--deflo-text-caption)]">
                    {post.publishedLabel}
                    {post.category ? ` — ${post.category}` : ""}
                  </p>
                  <h3 className="font-display mt-2 text-2xl leading-snug text-[var(--foreground)] group-hover:text-[var(--deflo-primary)]">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--deflo-text-secondary)] line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <DefloContactSection />
      </main>
    </div>
  );
}
