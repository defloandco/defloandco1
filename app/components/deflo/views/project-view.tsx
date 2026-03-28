"use client";

/** Project detail view (`/project/[slug]`). Hero, overview, gallery, philosophy quote, and prev/next nav. */

import Image from "next/image";
import Link from "next/link";
import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";
import type { ProjectRecord } from "@/lib/project-data";

export default function DefloProjectPage({ project }: { project: ProjectRecord }) {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <DefloNavbar activeHref="/projects" />

      <main>
        {/* Hero */}
        <section className="relative min-h-[85vh] overflow-hidden">
          <Image
            src={project.hero.src}
            alt={project.hero.alt}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative flex min-h-[85vh] flex-col items-center justify-end px-6 pb-20 text-center text-white">
            <h1 className="font-display font-thin text-5xl text-white md:text-7xl">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="mt-4 font-nav text-[12px] uppercase tracking-[0.25em] text-white/80">
                {project.subtitle}
              </p>
            )}
          </div>
        </section>

        {/* Overview */}
        <section className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-24">
            <div>
              <p className="font-nav mb-4 text-[11px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
                Overview
              </p>
              <h2 className="font-display text-4xl text-[var(--foreground)] md:text-5xl">
                {project.overviewTitle}
              </h2>
              {project.overviewParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-6 text-[15px] leading-relaxed text-[var(--deflo-text-secondary)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <aside className="lg:pt-12">
              {project.details.map((detail) => (
                <div
                  key={detail.label}
                  className="border-b border-[var(--deflo-rule-light)] py-5"
                >
                  <p className="font-nav text-[10px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
                    {detail.label}
                  </p>
                  <p className="mt-1 text-[15px] text-[var(--foreground)]">
                    {detail.value}
                  </p>
                </div>
              ))}
            </aside>
          </div>
        </section>

        {/* Gallery */}
        <section className="mx-auto max-w-[1400px] px-6 pb-24 md:px-10 md:pb-32">
          <div className="space-y-4">
            {project.gallery.map((image, index) => {
              const isOdd = index % 3 === 1;
              const isFull = index % 5 === 0;

              if (isFull) {
                return (
                  <div key={image.src} className="overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={1400}
                      height={788}
                      sizes="(max-width: 768px) 100vw, 1400px"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                );
              }

              if (isOdd && index + 1 < project.gallery.length) {
                const next = project.gallery[index + 1];
                return (
                  <div key={image.src} className="grid grid-cols-2 gap-4">
                    <div className="overflow-hidden">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={700}
                        height={875}
                        sizes="(max-width: 768px) 50vw, 700px"
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </div>
                    <div className="overflow-hidden">
                      <Image
                        src={next.src}
                        alt={next.alt}
                        width={700}
                        height={875}
                        sizes="(max-width: 768px) 50vw, 700px"
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </div>
                  </div>
                );
              }

              if (index > 0 && index % 3 === 2) {
                return null;
              }

              return (
                <div key={image.src} className="overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1400}
                    height={788}
                    sizes="(max-width: 768px) 100vw, 1400px"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Philosophy quote */}
        {project.philosophyQuote && (
          <section className="border-t border-[var(--deflo-rule-light)] py-24 md:py-32">
            <div className="mx-auto max-w-[800px] px-6 text-center md:px-10">
              <blockquote>
                <p className="font-display text-3xl leading-snug text-[var(--foreground)] md:text-4xl">
                  &ldquo;{project.philosophyQuote}&rdquo;
                </p>
              </blockquote>
              {project.philosophyAttribution && (
                <p className="mt-6 font-nav text-[11px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
                  {project.philosophyAttribution}
                </p>
              )}
            </div>
          </section>
        )}

        {/* Prev / Next navigation */}
        <section className="border-t border-[var(--deflo-rule-light)]">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="grid md:grid-cols-2 md:divide-x md:divide-[var(--deflo-rule-light)]">
              <Link
                href={`/project/${project.previousSlug}`}
                className="group flex flex-col py-14 pr-10 transition-colors"
              >
                <span className="font-nav text-[10px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
                  Previous
                </span>
                <span className="mt-2 font-display text-2xl text-[var(--foreground)] transition-colors group-hover:text-[var(--deflo-primary)]">
                  {project.previousLabel}
                </span>
              </Link>
              <Link
                href={`/project/${project.nextSlug}`}
                className="group flex flex-col py-14 md:items-end md:pl-10"
              >
                <span className="font-nav text-[10px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
                  Next
                </span>
                <span className="mt-2 font-display text-2xl text-[var(--foreground)] transition-colors group-hover:text-[var(--deflo-primary)]">
                  {project.nextLabel}
                </span>
              </Link>
            </div>

            <div className="border-t border-[var(--deflo-rule-light)] py-10 text-center">
              <Link
                href="/projects"
                className="font-nav text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)] border-b border-[var(--foreground)] pb-1 transition-colors hover:text-[var(--deflo-primary)] hover:border-[var(--deflo-primary)]"
              >
                View All Projects
              </Link>
            </div>
          </div>
        </section>

        <DefloContactSection />
      </main>
    </div>
  );
}
