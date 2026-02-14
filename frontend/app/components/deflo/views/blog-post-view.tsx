"use client";

import Link from "next/link";
import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";
import type { BlogRecord } from "@/lib/blog-data";

/** Escapes untrusted text for safe HTML rendering. */
function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Applies lightweight inline markdown transforms (code, links, bold, italics). */
function renderInlineMarkdown(text: string): string {
  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return html;
}

/** Converts a markdown-like text block into HTML used by the blog post template. */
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

/** Detailed blog post view with metadata strip, rich text sections, and prev/next links. */
export default function DefloBlogPostPage({ post }: { post: BlogRecord }) {
  return (
    <div className="bg-white text-[#2c2c2c]">
      <DefloNavbar activeItemLabel="Blog" />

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

        <DefloContactSection />
      </main>
    </div>
  );
}
