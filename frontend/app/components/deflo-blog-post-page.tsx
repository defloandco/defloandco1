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

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderInlineMarkdown(text: string): string {
  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return html;
}

function renderMarkdownBlock(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) {
    return "";
  }

  const fenced = trimmed.match(/^```([\s\S]*?)```$/);
  if (fenced) {
    return `<pre><code>${escapeHtml(fenced[1].trim())}</code></pre>`;
  }

  const lines = trimmed.split(/\r?\n/).map((line) => line.replace(/\s+$/, ""));

  if (lines.length && lines.every((line) => /^[-*]\s+/.test(line))) {
    const items = lines.map((line) => `<li>${renderInlineMarkdown(line.replace(/^[-*]\s+/, ""))}</li>`).join("");
    return `<ul>${items}</ul>`;
  }

  if (lines.length && lines.every((line) => /^\d+\.\s+/.test(line))) {
    const items = lines.map((line) => `<li>${renderInlineMarkdown(line.replace(/^\d+\.\s+/, ""))}</li>`).join("");
    return `<ol>${items}</ol>`;
  }

  if (lines.length && lines.every((line) => /^>\s?/.test(line))) {
    const quote = lines.map((line) => line.replace(/^>\s?/, "")).join("\n");
    return `<blockquote>${renderInlineMarkdown(quote).replaceAll("\n", "<br />")}</blockquote>`;
  }

  return `<p>${renderInlineMarkdown(trimmed).replaceAll("\n", "<br />")}</p>`;
}

function isDropdownItem(item: NavDropdownItem | NavDirectItem): item is NavDropdownItem {
  return "links" in item;
}

function Dropdown({ label, links }: { label: string; links: NavLinkItem[] }) {
  return (
    <div className="group relative -my-2 py-2">
      <button
        type="button"
        className="font-nav text-xs uppercase tracking-[0.28em] text-[#f5f5f0] transition hover:text-[#c4b5a5]"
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
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">First Name</span>
              <input type="text" className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">Last Name</span>
              <input type="text" className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90" />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">Email Address</span>
              <input type="email" className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">How Did You Hear About Us?</span>
              <input type="text" className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90" />
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">Message</span>
            <textarea className="min-h-24 resize-y border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90" />
          </label>

          <button type="submit" className="font-nav inline-flex h-11 w-full items-center justify-center bg-white px-7 text-[0.68rem] uppercase tracking-[0.26em] text-[#82594b] transition hover:bg-white/90">
            Submit
          </button>
        </form>

        <div className="flex flex-col justify-between gap-8">
          <h2 className="font-display whitespace-pre-line text-6xl uppercase leading-[1.05] tracking-[0.14em] text-black md:text-7xl lg:text-8xl">{"Lets\nCreate\nTogether"}</h2>
          <div className="space-y-3 border-t border-white/20 pt-10">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {socialTop.map((item) => (
                <a key={item} href="#" className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-black hover:opacity-70">
                  {item}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {socialBottom.map((item) => (
                <a key={item} href="#" className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-black hover:opacity-70">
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

export default function DefloBlogPostPage({ post }: { post: BlogRecord }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-white text-[#2c2c2c]">
      <nav className="sticky top-0 z-40 border-b border-black/15 bg-[#844b40]">
        <div className="mx-auto flex w-full max-w-[1350px] items-center justify-between px-5 py-5 md:px-8 lg:px-12">
          <Link href="/" className="block w-[168px] shrink-0 md:w-[220px]">
            <img src="https://defloandco.com/wp-content/uploads/2025/07/deflo-and-co-logo-interior-design-firm.png" alt="DeFlo & Co" className="w-full object-contain" />
          </Link>

          <button type="button" className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden" onClick={() => setMenuOpen((prev) => !prev)} aria-label="Toggle menu">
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
                  className={`font-nav text-xs uppercase tracking-[0.28em] transition hover:text-[#c4b5a5] ${item.label === "Blog" ? "text-[#c4b5a5]" : "text-[#f5f5f0]"}`}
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
        <section className="relative min-h-[calc(100dvh-80px)] overflow-hidden">
          <img src={post.hero.src} alt={post.hero.alt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-80px)] max-w-[900px] flex-col items-center justify-center px-6 text-center text-white">
            <h1 className="font-display text-4xl leading-tight md:text-6xl">{post.title}</h1>
            {post.subtitle ? (
              <p className="font-nav mt-6 text-xs uppercase tracking-[0.28em] text-white/85">{post.subtitle}</p>
            ) : null}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1200px] bg-white px-6 py-10 md:px-10 md:py-14">
          <div className="font-nav flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[0.63rem] uppercase tracking-[0.22em] text-[#8a5648]">
            {post.publishedLabel ? <span>{post.publishedLabel}</span> : null}
            {post.category ? <span>{post.category}</span> : null}
            {post.author ? <span>By {post.author}</span> : null}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1100px] px-6 pb-20 md:px-10">
          {post.contentSections.map((section) => (
            <article key={`${post.slug}-${section.heading}`} className="border-t border-[#ece5da] py-12 first:border-t-0 first:pt-0">
              {section.heading ? (
                <h2 className="font-display mb-6 text-4xl text-[#2c2c2c] md:text-5xl">{section.heading}</h2>
              ) : null}
              <div className="space-y-6">
                {section.paragraphs.map((paragraph, index) => (
                  <div
                    key={`${post.slug}-${section.heading}-${index}`}
                    className="[&>blockquote]:border-l-2 [&>blockquote]:border-[#d7cabc] [&>blockquote]:pl-4 [&>blockquote]:text-[#6b5c52] [&>code]:rounded [&>code]:bg-[#f4f1ed] [&>code]:px-1.5 [&>code]:py-0.5 [&>code]:text-[0.92em] [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:text-lg [&>ol]:leading-8 [&>ol]:text-[#5f5f5f] [&>p]:text-lg [&>p]:leading-8 [&>p]:text-[#5f5f5f] [&>pre]:overflow-x-auto [&>pre]:rounded-lg [&>pre]:bg-[#2c2c2c] [&>pre]:p-4 [&>pre]:text-[#f5f5f0] [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:text-lg [&>ul]:leading-8 [&>ul]:text-[#5f5f5f] [&_a]:text-[#8a5648] [&_a]:underline [&_a]:underline-offset-2"
                    dangerouslySetInnerHTML={{ __html: renderMarkdownBlock(paragraph) }}
                  />
                ))}
              </div>
            </article>
          ))}

          {post.gallery.length ? (
            <div className="space-y-10 border-t border-[#ece5da] pt-12">
              {post.gallery.map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} className="w-full object-cover" />
              ))}
            </div>
          ) : null}

          <div className="mt-16 flex flex-wrap justify-between gap-6 border-t border-[#ece5da] pt-10">
            {post.previousSlug ? (
              <Link href={`/blog/${post.previousSlug}`} className="font-nav text-[0.64rem] uppercase tracking-[0.24em] text-[#8a5648] hover:text-[#5f372d]">
                Prev: {post.previousLabel}
              </Link>
            ) : <span />}

            {post.nextSlug ? (
              <Link href={`/blog/${post.nextSlug}`} className="font-nav text-[0.64rem] uppercase tracking-[0.24em] text-[#8a5648] hover:text-[#5f372d]">
                Next: {post.nextLabel}
              </Link>
            ) : null}
          </div>
        </section>

        <ContactSection />
      </main>
    </div>
  );
}
