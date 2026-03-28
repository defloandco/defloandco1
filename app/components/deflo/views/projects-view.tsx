"use client";

/** Projects listing view (`/projects`). Grid of project cards with hover effects. */

import Image from "next/image";
import Link from "next/link";
import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";
import type { ProjectListItem } from "@/lib/project-data";

type Props = {
  projects: ProjectListItem[];
};

export default function DefloProjectsPage({ projects }: Props) {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <DefloNavbar activeHref="/projects" solid />

      <main>
        {/* Page header */}
        <section className="mx-auto max-w-[1200px] px-6 pt-32 pb-16 md:px-10 md:pt-40 md:pb-20">
          <p className="font-nav mb-4 text-[11px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
            Portfolio
          </p>
          <h1 className="font-display font-thin text-5xl text-[var(--foreground)] md:text-6xl lg:text-7xl">
            Our Work
          </h1>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[var(--deflo-text-secondary)]">
            A curated selection of residential and commercial projects — each one a collaboration,
            each one a story.
          </p>
        </section>

        {/* Projects grid */}
        <section className="mx-auto max-w-[1200px] px-6 pb-24 md:px-10 md:pb-32">
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            {projects.map((project, i) => (
              <Link
                key={project.slug}
                href={`/project/${project.slug}`}
                className="group block"
              >
                <div className="overflow-hidden">
                  <Image
                    src={project.hero.src}
                    alt={project.hero.alt || project.title}
                    width={600}
                    height={750}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={i < 2}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4">
                  <h2 className="font-display text-2xl text-[var(--foreground)]">
                    {project.title}
                  </h2>
                  {project.subtitle && (
                    <p className="mt-1 font-nav text-[12px] uppercase tracking-[0.15em] text-[var(--deflo-text-caption)]">
                      {project.subtitle}
                    </p>
                  )}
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
