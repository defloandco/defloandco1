"use client";

import Link from "next/link";
import { useMemo } from "react";
import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";
import type { ProjectRecord } from "@/lib/project-data";

/** Alternating width/height pattern used for non-full-width gallery rows. */
const gridPattern = [
  { left: 60, right: 40, height: 600, side: "left" as const },
  { left: 60, right: 40, height: 500, side: "right" as const },
  { left: 65, right: 35, height: 550, side: "left" as const },
  { left: 55, right: 45, height: 480, side: "right" as const },
  { left: 70, right: 30, height: 620, side: "left" as const },
  { left: 50, right: 50, height: 520, side: "right" as const },
  { left: 55, right: 45, height: 580, side: "left" as const },
  { left: 58, right: 42, height: 460, side: "right" as const },
  { left: 68, right: 32, height: 600, side: "left" as const },
  { left: 52, right: 48, height: 540, side: "right" as const },
];

/** Project detail view for `/project/[project_id]`. */
export default function DefloProjectPage({ project }: { project: ProjectRecord }) {
  const fullWidthIndices = useMemo(
    () => (project.gallery.length <= 6 ? new Set([3]) : new Set([5])),
    [project.gallery.length],
  );

  return (
    <div className="bg-white text-[#2c2c2c]">
      <DefloNavbar activeDropdownLabel="Projects" />

      <main>
        <section className="relative min-h-[calc(100dvh-80px)] overflow-hidden">
          <img
            src={project.hero.src}
            alt={project.hero.alt}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 flex min-h-[calc(100dvh-80px)] items-center justify-center px-5 text-center text-white">
            <div>
              <h1 className="font-display text-5xl font-normal md:text-6xl">{project.title}</h1>
              <p className="mt-5 text-lg uppercase tracking-[2px] text-white/90 md:text-xl">
                {project.subtitle}
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-24 md:px-12">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid gap-16 md:grid-cols-[2fr_1fr] md:gap-20">
              <div>
                <h2 className="font-display text-4xl text-[#2c2c2c] md:text-5xl">
                  {project.overviewTitle}
                </h2>
                {project.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-8 text-lg leading-8 text-[#666666]">
                    {paragraph}
                  </p>
                ))}
              </div>
              <aside>
                {project.details.map((detail) => (
                  <div key={detail.label} className="mb-10">
                    <h3 className="font-display mb-2 text-base uppercase tracking-[2px] text-[#8a5648]">
                      {detail.label}
                    </h3>
                    <p className="text-[1.1rem] text-[#2c2c2c]">{detail.value}</p>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-[#f4f1ed] px-0 py-20">
          <div className="mx-auto max-w-[1400px] px-6 md:px-12">
            {project.gallery.map((image, index) => {
              if (fullWidthIndices.has(index)) {
                return (
                  <article key={image.src} className="mb-20 overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="h-[70vh] w-full object-cover object-center"
                    />
                  </article>
                );
              }

              const nonFullIndex = project.gallery
                .slice(0, index)
                .filter((_, i) => !fullWidthIndices.has(i)).length;
              const pattern = gridPattern[nonFullIndex % gridPattern.length];

              if (pattern.side === "left") {
                return (
                  <article
                    key={image.src}
                    className="mb-20 grid items-center"
                    style={{ gridTemplateColumns: `${pattern.left}% ${pattern.right}%` }}
                  >
                    <div className="overflow-hidden" style={{ height: `${pattern.height}px` }}>
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div />
                  </article>
                );
              }

              return (
                <article
                  key={image.src}
                  className="mb-20 grid items-center"
                  style={{ gridTemplateColumns: `${pattern.left}% ${pattern.right}%` }}
                >
                  <div />
                  <div className="overflow-hidden" style={{ height: `${pattern.height}px` }}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="bg-[#8a5648] px-6 py-24 text-center text-white md:px-12">
          <div className="mx-auto max-w-[800px]">
            <h2 className="font-display text-4xl md:text-5xl">{project.philosophyTitle}</h2>
            <p className="mt-8 text-xl leading-9 text-white/90">&quot;{project.philosophyQuote}&quot;</p>
            <p className="mt-7 text-base italic text-white/70">— {project.philosophyAttribution}</p>
          </div>
        </section>

        <section className="border-t border-[#eeeeee] bg-white px-6 py-16 md:px-12">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid gap-10 md:grid-cols-2">
              <div className="text-left">
                <p className="mb-2 text-sm uppercase tracking-[2px] text-[#8a5648]">Previous Project</p>
                <Link
                  href={`/project/${project.previousSlug}`}
                  className="font-display text-2xl text-[#2c2c2c] transition hover:text-[#8a5648]"
                >
                  {project.previousLabel}
                </Link>
              </div>

              <div className="text-left md:text-right">
                <p className="mb-2 text-sm uppercase tracking-[2px] text-[#8a5648]">Next Project</p>
                <Link
                  href={`/project/${project.nextSlug}`}
                  className="font-display text-2xl text-[#2c2c2c] transition hover:text-[#8a5648]"
                >
                  {project.nextLabel}
                </Link>
              </div>
            </div>

            <div className="mt-14 text-center">
              <Link
                href="/"
                className="inline-block border-2 border-[#8a5648] px-10 py-4 text-base uppercase tracking-[1px] text-[#8a5648] transition hover:bg-[#8a5648] hover:text-white"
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
