"use client";

/** Our Team view (`/our-team`). Hero, team bios with portraits. */

import Image from "next/image";
import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";

export default function DefloOurTeamPage() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <DefloNavbar activeHref="/our-team" />

      <main>
        {/* Hero */}
        <section className="relative min-h-[70vh] overflow-hidden">
          <Image
            src="https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_01.jpeg"
            alt="DeFlo & Co studio"
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative flex min-h-[70vh] flex-col items-center justify-end px-6 pb-20 text-center text-white">
            <p className="font-nav mb-4 text-[11px] uppercase tracking-[0.25em] text-white/70">
              The Studio
            </p>
            <h1 className="font-display text-5xl font-thin text-white md:text-7xl">
              Our Team
            </h1>
          </div>
        </section>

        {/* Intro */}
        <section className="mx-auto max-w-[800px] px-6 py-24 text-center md:py-32">
          <p className="font-display text-2xl font-thin leading-relaxed text-[var(--foreground)] md:text-3xl">
            Sarah and Jeff&rsquo;s partnership represents the perfect fusion of
            creative vision and technical mastery — building a studio known for
            interiors that are deeply meaningful and expertly crafted.
          </p>
        </section>

        {/* Sarah */}
        <section className="border-t border-[var(--deflo-rule-light)]">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="grid items-center gap-12 py-24 lg:grid-cols-[1fr_1fr] lg:gap-20 md:py-32">
              <div className="overflow-hidden">
                <Image
                  src="https://defloandco.com/wp-content/uploads/2025/07/sarah.jpg"
                  alt="Sarah DeFlorio"
                  width={600}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div>
                <p className="font-nav mb-3 text-[10px] uppercase tracking-[0.2em] text-[var(--deflo-primary)]">
                  Creative Director
                </p>
                <h2 className="font-display text-4xl font-thin leading-[1.1] text-[var(--foreground)] md:text-5xl">
                  Sarah DeFlorio
                </h2>
                <p className="mt-8 text-[15px] font-light leading-relaxed text-[var(--deflo-text-secondary)]">
                  Sarah&rsquo;s journey in design began with her studies in architecture, where she
                  developed a deep appreciation for spatial relationships and the profound impact of
                  thoughtful design on human experience. Her travels through Europe exposed her to
                  centuries of craftsmanship and timeless design principles that continue to
                  influence her work today.
                </p>
                <p className="mt-5 text-[15px] font-light leading-relaxed text-[var(--deflo-text-secondary)]">
                  As Creative Director, Sarah brings a unique blend of architectural precision and
                  artistic vision to every project. Her philosophy centers on creating spaces that
                  not only reflect current aesthetics but also possess the timeless quality to evolve
                  gracefully with her clients&rsquo; lives.
                </p>
                <blockquote className="mt-10 border-l-2 border-[var(--deflo-primary)] pl-6">
                  <p className="font-display text-xl font-thin leading-relaxed text-[var(--foreground)] md:text-2xl">
                    &ldquo;Design is not just about creating beautiful spaces — it&rsquo;s about crafting
                    environments that enhance the way we live.&rdquo;
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* Jeff */}
        <section className="border-t border-[var(--deflo-rule-light)] bg-[var(--deflo-cream)]">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="grid items-center gap-12 py-24 lg:grid-cols-[1fr_1fr] lg:gap-20 md:py-32">
              <div className="order-2 lg:order-1">
                <p className="font-nav mb-3 text-[10px] uppercase tracking-[0.2em] text-[var(--deflo-primary)]">
                  Design Partner
                </p>
                <h2 className="font-display text-4xl font-thin leading-[1.1] text-[var(--foreground)] md:text-5xl">
                  Jeff DeFlorio
                </h2>
                <p className="mt-8 text-[15px] font-light leading-relaxed text-[var(--deflo-text-secondary)]">
                  Jeff&rsquo;s extensive background in construction and project management brings a
                  unique perspective to the design process. Having worked on projects across the
                  globe, he understands the intricate balance between creative vision and practical
                  execution.
                </p>
                <p className="mt-5 text-[15px] font-light leading-relaxed text-[var(--deflo-text-secondary)]">
                  As Design Partner, Jeff ensures that every creative concept can be successfully
                  realized, managing complex timelines, coordinating with skilled craftsmen, and
                  maintaining the highest standards of quality throughout the construction process.
                </p>
                <blockquote className="mt-10 border-l-2 border-[var(--deflo-primary)] pl-6">
                  <p className="font-display text-xl font-thin leading-relaxed text-[var(--foreground)] md:text-2xl">
                    &ldquo;Great design happens when creative vision meets flawless execution.&rdquo;
                  </p>
                </blockquote>
              </div>
              <div className="order-1 overflow-hidden lg:order-2">
                <Image
                  src="https://defloandco.com/wp-content/uploads/2025/07/jeff.jpg"
                  alt="Jeff DeFlorio"
                  width={600}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <DefloContactSection />
      </main>
    </div>
  );
}
