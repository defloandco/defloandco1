"use client";

import Link from "next/link";
import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";
import type { BlogRecord } from "@/lib/blog-data";

/**
 * Blog index view.
 * Renders a featured article plus a responsive grid of remaining posts.
 */
export default function DefloBlogPage({ posts }: { posts: BlogRecord[] }) {
  const featuredPost = posts.find((post) => post.isFeatured) ?? posts[0];
  const regularPosts = posts.filter((post) => post.slug !== featuredPost?.slug);

  return (
    <div className="bg-white text-[#2c2c2c]">
      <DefloNavbar activeItemLabel="Blog" />

      <main>
        <section className="relative flex min-h-[calc(100dvh-80px)] items-center justify-center overflow-hidden px-5 text-center text-white">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-portfolio.mp4"
            autoPlay
            muted
            loop
            playsInline
            poster="https://defloandco.com/wp-content/uploads/2025/07/Beverley-hills-interior-design_32.jpeg"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative z-10 max-w-4xl">
            <h1 className="font-display text-5xl uppercase tracking-[0.12em] md:text-7xl">
              Midweek Chronicles
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-white/90 md:text-lg">
              Stories, insights, and inspiration from the world of interior design.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1350px] bg-white px-5 py-16 md:px-8 md:py-20 lg:px-12">
          {featuredPost ? (
            <article className="mb-16 border-b border-[#e9e3db] pb-16">
              <div className="grid items-center gap-10 md:grid-cols-2">
                <div className="overflow-hidden rounded-sm">
                  <img
                    src={featuredPost.hero.src}
                    alt={featuredPost.hero.alt}
                    className="h-[320px] w-full object-cover md:h-[420px]"
                  />
                </div>
                <div>
                  <p className="font-nav text-[0.62rem] uppercase tracking-[0.26em] text-[#8a5648]">
                    Featured Chronicle
                  </p>
                  <h2 className="font-display mt-4 text-4xl leading-tight text-[#2c2c2c] md:text-5xl">
                    <Link href={`/blog/${featuredPost.slug}`} className="hover:text-[#8a5648]">
                      {featuredPost.title}
                    </Link>
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-7 text-[#666]">{featuredPost.excerpt}</p>
                  <p className="font-nav mt-6 text-[0.62rem] uppercase tracking-[0.24em] text-[#9a9389]">
                    {featuredPost.publishedLabel} {featuredPost.category ? `• ${featuredPost.category}` : ""}
                  </p>
                </div>
              </div>
            </article>
          ) : null}

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {regularPosts.map((post) => (
              <article key={post.slug} className="group bg-[#f4f1ed] p-5">
                <div className="overflow-hidden rounded-sm">
                  <img
                    src={post.hero.src}
                    alt={post.hero.alt}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="font-display mt-5 text-3xl leading-tight text-[#2c2c2c]">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#8a5648]">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#666]">{post.excerpt}</p>
                <p className="font-nav mt-5 text-[0.6rem] uppercase tracking-[0.24em] text-[#9a9389]">
                  {post.publishedLabel} {post.category ? `• ${post.category}` : ""}
                </p>
              </article>
            ))}
          </div>
        </section>

        <DefloContactSection />
      </main>
    </div>
  );
}
