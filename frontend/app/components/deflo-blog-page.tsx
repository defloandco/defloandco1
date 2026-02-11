"use client";

import Link from "next/link";
import { useState } from "react";
import type { BlogRecord } from "@/lib/blog-data";

type NavLinkItem = {
  label: string;
  href: string;
};

type NavDropdownItem = {
  label: string;
  links: NavLinkItem[];
};

type NavDirectItem = {
  label: string;
  href: string;
};

const navItems: (NavDropdownItem | NavDirectItem)[] = [
  {
    label: "The Studio",
    links: [
      { label: "Our Team", href: "/our-team" },
      { label: "Our Process", href: "/our-process" },
    ],
  },
  {
    label: "Projects",
    links: [
      { label: "Toy Factory Loft", href: "/project/toy-factory-loft" },
      { label: "Chateau Marmont", href: "/project/chateau-marmont" },
      { label: "Sunset Park", href: "/project/sunset-park" },
      { label: "Craftsman Bungalow", href: "/project/craftsman-bungalow" },
      { label: "Venice Beach House", href: "/project/venice-beach-house" },
      { label: "Artisanal Ice Cream", href: "/project/artisanal-ice-cream" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "#contact" },
];

const socialTop = ["Pinterest", "Facebook", "Instagram", "Houzz"];
const socialBottom = ["Careers", "Press", "Newsletter", "Chronicles"];

function isDropdownItem(item: NavDropdownItem | NavDirectItem): item is NavDropdownItem {
  return "links" in item;
}

function Dropdown({
  label,
  links,
  active,
}: {
  label: string;
  links: NavLinkItem[];
  active?: boolean;
}) {
  return (
    <div className="group relative -my-2 py-2">
      <button
        type="button"
        className={`font-nav text-xs uppercase tracking-[0.28em] transition hover:text-[#c4b5a5] ${
          active ? "text-[#c4b5a5]" : "text-[#f5f5f0]"
        }`}
      >
        {label}
      </button>
      <div className="invisible absolute left-0 top-full z-20 min-w-52 pt-1 opacity-0 transition group-hover:visible group-hover:opacity-100">
        <ul className="min-w-52 bg-[#8a574a] p-0 shadow-xl shadow-black/10">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-nav block border-b border-black/5 px-5 py-3 text-[0.68rem] uppercase tracking-[0.2em] text-white transition hover:bg-transparent hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1350px] bg-[#844b40] px-5 pb-20 pt-16 text-white md:px-8 lg:px-12"
    >
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="space-y-6 p-0 md:p-0">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                First Name
              </span>
              <input
                type="text"
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                Last Name
              </span>
              <input
                type="text"
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                Email Address
              </span>
              <input
                type="email"
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                How Did You Hear About Us?
              </span>
              <input
                type="text"
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
              Message
            </span>
            <textarea className="min-h-24 resize-y border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90" />
          </label>

          <button
            type="submit"
            className="font-nav inline-flex h-11 w-full items-center justify-center bg-white px-7 text-[0.68rem] uppercase tracking-[0.26em] text-[#82594b] transition hover:bg-white/90"
          >
            Submit
          </button>
        </form>

        <div className="flex flex-col justify-between gap-8">
          <h2 className="font-display whitespace-pre-line text-6xl uppercase leading-[1.05] tracking-[0.14em] text-black md:text-7xl lg:text-8xl">
            {"Lets\nCreate\nTogether"}
          </h2>
          <div className="space-y-3 border-t border-white/20 pt-10">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {socialTop.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-black hover:opacity-70"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {socialBottom.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-black hover:opacity-70"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DefloBlogPage({ posts }: { posts: BlogRecord[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const featuredPost = posts.find((post) => post.isFeatured) ?? posts[0];
  const regularPosts = posts.filter((post) => post.slug !== featuredPost?.slug);

  return (
    <div className="bg-white text-[#2c2c2c]">
      <nav className="sticky top-0 z-40 border-b border-black/15 bg-[#844b40]">
        <div className="mx-auto flex w-full max-w-[1350px] items-center justify-between px-5 py-5 md:px-8 lg:px-12">
          <Link href="/" className="block w-[168px] shrink-0 md:w-[220px]">
            <img
              src="https://defloandco.com/wp-content/uploads/2025/07/deflo-and-co-logo-interior-design-firm.png"
              alt="DeFlo & Co"
              className="w-full object-contain"
            />
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span className="h-0.5 w-6 bg-white" />
            <span className="h-0.5 w-6 bg-white" />
            <span className="h-0.5 w-6 bg-white" />
          </button>

          <div className="hidden items-center gap-8 md:flex lg:gap-11">
            {navItems.map((item) => {
              if (isDropdownItem(item)) {
                return <Dropdown key={item.label} label={item.label} links={item.links} />;
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`font-nav text-xs uppercase tracking-[0.28em] transition hover:text-[#c4b5a5] ${
                    item.label === "Blog" ? "text-[#c4b5a5]" : "text-[#f5f5f0]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-black/20 bg-[#844b40] px-5 py-4 md:hidden">
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.label} className="space-y-2">
                  {isDropdownItem(item) ? (
                    <>
                      <p className="font-nav text-xs uppercase tracking-[0.28em] text-white/70">
                        {item.label}
                      </p>
                      <ul className="space-y-2 border-l border-white/20 pl-4">
                        {item.links.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              className="font-nav text-[0.68rem] uppercase tracking-[0.24em] text-[#f5f5f0]"
                              onClick={() => setMenuOpen(false)}
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <a
                      href={item.href}
                      className="font-nav text-xs uppercase tracking-[0.28em] text-[#f5f5f0]"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </nav>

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

        <ContactSection />
      </main>
    </div>
  );
}
