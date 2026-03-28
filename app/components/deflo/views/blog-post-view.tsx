"use client";

/**
 * Blog post detail view (`/blog/[slug]`).
 *
 * Renders hero, metadata strip, article body with inline markdown,
 * image gallery, and prev/next navigation.
 */

import Image from "next/image";
import Link from "next/link";
import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";
import type { BlogRecord } from "@/lib/blog-data";

// ---------------------------------------------------------------------------
// Markdown helpers
// ---------------------------------------------------------------------------

/** Escape HTML entities in user-supplied text. */
function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Convert inline markdown (bold, italic, code, links) to HTML. */
function renderInlineMarkdown(text: string): string {
  let html = escapeHtml(text);
  // `code` — inline code wrapped in backticks
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  // [text](url) — markdown links
  html = html.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
  );
  // **bold** — double asterisks (must run before single)
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // *italic* — single asterisks
  html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return html;
}

/** Convert a block of text to HTML, handling lists, blockquotes, and fenced code. */
function renderMarkdownBlock(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";

  // ```...``` — fenced code block (entire text wrapped in triple backticks)
  const fenced = trimmed.match(/^```([\s\S]*?)```$/);
  if (fenced) {
    return `<pre><code>${escapeHtml(fenced[1].trim())}</code></pre>`;
  }

  // Split into lines, strip trailing whitespace (\s+$ matches trailing spaces/tabs)
  const lines = trimmed.split(/\r?\n/).map((line) => line.replace(/\s+$/, ""));

  // - or * followed by space — unordered list items
  if (lines.length && lines.every((line) => /^[-*]\s+/.test(line))) {
    const items = lines
      .map((line) => `<li>${renderInlineMarkdown(line.replace(/^[-*]\s+/, ""))}</li>`)
      .join("");
    return `<ul>${items}</ul>`;
  }

  // 1. 2. 3. etc — ordered list items
  if (lines.length && lines.every((line) => /^\d+\.\s+/.test(line))) {
    const items = lines
      .map((line) => `<li>${renderInlineMarkdown(line.replace(/^\d+\.\s+/, ""))}</li>`)
      .join("");
    return `<ol>${items}</ol>`;
  }

  // > prefix — blockquote lines
  if (lines.length && lines.every((line) => /^>\s?/.test(line))) {
    const quote = lines.map((line) => line.replace(/^>\s?/, "")).join("\n");
    return `<blockquote>${renderInlineMarkdown(quote).replaceAll("\n", "<br />")}</blockquote>`;
  }

  return `<p>${renderInlineMarkdown(trimmed).replaceAll("\n", "<br />")}</p>`;
}

export default function DefloBlogPostPage({ post }: { post: BlogRecord }) {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <DefloNavbar activeHref="/blog" />

      <main>
        {/* Hero */}
        <section className="relative min-h-[70vh] overflow-hidden">
          <Image
            src={post.hero.src}
            alt={post.hero.alt}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative flex min-h-[70vh] flex-col items-center justify-end px-6 pb-16 text-center text-white">
            {post.category && (
              <p className="font-nav mb-4 text-[10px] uppercase tracking-[0.25em] text-white/70">
                {post.category}
              </p>
            )}
            <h1 className="font-display font-thin max-w-3xl text-4xl leading-tight text-white md:text-6xl">
              {post.title}
            </h1>
          </div>
        </section>

        {/* Metadata strip */}
        <div className="border-b border-[var(--deflo-rule-light)]">
          <div className="mx-auto flex max-w-[800px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-6">
            {post.publishedLabel && (
              <span className="font-nav text-[10px] uppercase tracking-[0.15em] text-[var(--deflo-text-caption)]">
                {post.publishedLabel}
              </span>
            )}
            {post.author && (
              <span className="font-nav text-[10px] uppercase tracking-[0.15em] text-[var(--deflo-text-caption)]">
                By {post.author}
              </span>
            )}
          </div>
        </div>

        {/* Article body */}
        <article className="mx-auto max-w-[720px] px-6 py-16 md:py-20">
          {post.contentSections.map((section) => (
            <div
              key={`${post.slug}-${section.heading}`}
              className="mb-12 last:mb-0"
            >
              {section.heading && (
                <h2 className="font-display mb-6 text-3xl text-[var(--foreground)] md:text-4xl">
                  {section.heading}
                </h2>
              )}
              <div className="space-y-5">
                {section.paragraphs.map((paragraph, index) => (
                  <div
                    key={`${post.slug}-${section.heading}-${index}`}
                    className="[&>blockquote]:border-l-2 [&>blockquote]:border-[var(--deflo-primary)] [&>blockquote]:pl-6 [&>blockquote]:text-[var(--deflo-text-secondary)] [&>blockquote]:italic [&>code]:rounded [&>code]:bg-[var(--deflo-cream)] [&>code]:px-1.5 [&>code]:py-0.5 [&>code]:text-[0.92em] [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:text-[15px] [&>ol]:leading-relaxed [&>ol]:text-[var(--deflo-text-secondary)] [&>p]:text-[15px] [&>p]:leading-relaxed [&>p]:text-[var(--deflo-text-secondary)] [&>pre]:overflow-x-auto [&>pre]:rounded [&>pre]:bg-[#1a1a1a] [&>pre]:p-5 [&>pre]:text-sm [&>pre]:text-[#e5e5e5] [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:text-[15px] [&>ul]:leading-relaxed [&>ul]:text-[var(--deflo-text-secondary)] [&_a]:text-[var(--deflo-primary)] [&_a]:underline [&_a]:underline-offset-2"
                    dangerouslySetInnerHTML={{ __html: renderMarkdownBlock(paragraph) }}
                  />
                ))}
              </div>
            </div>
          ))}

          {post.gallery.length > 0 && (
            <div className="mt-16 space-y-6 border-t border-[var(--deflo-rule-light)] pt-12">
              {post.gallery.map((image) => (
                <Image
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={720}
                  height={480}
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="w-full object-cover"
                />
              ))}
            </div>
          )}
        </article>

        {/* Prev / Next */}
        <section className="border-t border-[var(--deflo-rule-light)]">
          <div className="mx-auto max-w-[800px] px-6">
            <div className="flex flex-wrap justify-between gap-6 py-10">
              {post.previousSlug ? (
                <Link
                  href={`/blog/${post.previousSlug}`}
                  className="group"
                >
                  <span className="font-nav block text-[10px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
                    Previous
                  </span>
                  <span className="mt-1 block font-display text-lg text-[var(--foreground)] transition-colors group-hover:text-[var(--deflo-primary)]">
                    {post.previousLabel}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {post.nextSlug && (
                <Link
                  href={`/blog/${post.nextSlug}`}
                  className="group text-right"
                >
                  <span className="font-nav block text-[10px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
                    Next
                  </span>
                  <span className="mt-1 block font-display text-lg text-[var(--foreground)] transition-colors group-hover:text-[var(--deflo-primary)]">
                    {post.nextLabel}
                  </span>
                </Link>
              )}
            </div>
          </div>
        </section>

        <DefloContactSection />
      </main>
    </div>
  );
}
