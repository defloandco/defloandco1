"use client";

/** Landing page view (`/`). Full-bleed hero video, featured projects, services, and philosophy. */

import Image from "next/image";
import Link from "next/link";
import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";
import { Reveal } from "@/app/components/reveal";
import { ParallaxImage } from "@/app/components/parallax-image";

type FeaturedProject = {
  slug: string;
  title: string;
  image: string;
  alt: string;
};

const featuredProjects: FeaturedProject[] = [
  {
    slug: "toy-factory-loft",
    title: "Toy Factory Loft",
    image: "/portfolio/toy-factory-loft/hero.jpeg",
    alt: "Industrial loft with exposed concrete, steel columns, and mid-century dining setup",
  },
  {
    slug: "chateau-marmont",
    title: "Chateau Marmont",
    image: "/portfolio/chateau-marmont/hero.jpg",
    alt: "Luxurious white marble bathroom with freestanding tub and garden view",
  },
  {
    slug: "craftsman-bungalow",
    title: "Craftsman Bungalow",
    image: "/portfolio/craftsman-bungalow/hero.jpg",
    alt: "Aerial view of craftsman home at sunset with pool and ocean views",
  },
  {
    slug: "sunset-park",
    title: "Sunset Park",
    image: "/portfolio/sunset-park/hero.jpg",
    alt: "Modern outdoor deck with dining and lounge areas",
  },
];

const services = [
  { label: "Residential & Commercial Design", icon: "/icons/residential.png", invert: false },
  { label: "Space Planning & Renovations", icon: "/icons/space.png" },
  { label: "Custom Furniture Design", icon: "/icons/bespoke.png" },
  { label: "Hardscape Design", icon: "/icons/hardscape.png", invert: true },
  { label: "Curb Appeal Enhancements", icon: "/icons/outdoor.png", invert: true },
  { label: "Art Curation", icon: "/icons/art.png", invert: true },
  { label: "Lighting Design", icon: "/icons/lightning.png", invert: true },
  { label: "Color Consulting", icon: "/icons/color.png" },
  { label: "Historical Restorations", icon: "/icons/historical.png" },
  { label: "Project Management", icon: "/icons/management.png", invert: true },
];

export default function DefloLandingView() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <DefloNavbar />

      <main>
        {/* Hero — full-bleed video with centered text */}
        <section className="relative min-h-screen w-full overflow-hidden bg-black">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/hero-poster.jpg"
            className="absolute inset-0 h-full w-full scale-110 object-cover"
            src="/hero.mp4"
          >
            <track kind="captions" />
          </video>
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
            <Reveal direction="up" duration={900} distance={40}>
              <h1 className="font-display text-5xl font-thin leading-[1.05] text-white md:text-7xl lg:text-8xl">
                Design with
                <br />
                Intention
              </h1>
            </Reveal>
            <Reveal direction="up" delay={200} duration={900} distance={20}>
              <p className="mt-6 max-w-lg font-nav text-[12px] uppercase tracking-[0.25em] text-white/80">
                Interior design &amp; remodeling — Los Angeles
              </p>
            </Reveal>
          </div>
        </section>

        {/* Introduction */}
        <section className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid items-center gap-16 lg:grid-cols-[1fr_1fr]">
            <Reveal direction="up">
              <p className="font-nav mb-4 text-[11px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
                The Studio
              </p>
              <h2 className="font-display text-4xl font-thin leading-[1.1] text-[var(--foreground)] md:text-5xl">
                The Art of
                <br />
                Interior Design
              </h2>
              <p className="mt-8 max-w-lg text-[15px] font-light leading-relaxed text-[var(--deflo-text-secondary)]">
                We specialize in creating personalized interior designs through a
                multidisciplinary approach, tailored to meet each client&rsquo;s needs.
                Our work highlights the transformative impact of thoughtful design,
                where aesthetics meet functionality.
              </p>
              <p className="mt-5 max-w-lg text-[15px] font-light leading-relaxed text-[var(--deflo-text-secondary)]">
                We take a holistic approach, focusing on human-centered experiences
                and meaningful storytelling.
              </p>
              <Link
                href="/our-team"
                className="mt-8 inline-block font-nav text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)] border-b border-[var(--foreground)] pb-1 transition-colors hover:text-[var(--deflo-primary)] hover:border-[var(--deflo-primary)]"
              >
                Meet the Team
              </Link>
            </Reveal>
            <Reveal direction="up" delay={150}>
              <Image
                src="/portfolio/craftsman-bungalow-36.jpg"
                alt="Warm craftsman living room with coffered ceiling, fireplace, and window seat"
                width={600}
                height={750}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/5] w-full object-cover"
              />
            </Reveal>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="bg-[var(--deflo-cream)] py-24 md:py-32">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <Reveal direction="up" className="mb-16 flex items-end justify-between">
              <div>
                <p className="font-nav mb-4 text-[11px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
                  Portfolio
                </p>
                <h2 className="font-display text-4xl font-thin leading-[1.1] text-[var(--foreground)] md:text-5xl">
                  Featured Projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="hidden font-nav text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)] border-b border-[var(--foreground)] pb-1 transition-colors hover:text-[var(--deflo-primary)] hover:border-[var(--deflo-primary)] md:inline-block"
              >
                View All
              </Link>
            </Reveal>

            <div className="grid gap-6 md:grid-cols-2">
              {featuredProjects.map((project, i) => (
                <Reveal key={project.slug} direction="up" delay={i * 120} distance={25}>
                  <Link
                    href={`/project/${project.slug}`}
                    className="group block"
                  >
                    <div className="overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        width={600}
                        height={750}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority={i < 2}
                        className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] md:aspect-[4/5]"
                      />
                    </div>
                    <div className="mt-4">
                      <h3 className="font-nav text-[13px] font-normal uppercase tracking-[0.15em] text-[var(--foreground)]">
                        {project.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <Reveal direction="up" delay={400}>
              <div className="mt-10 text-center md:hidden">
                <Link
                  href="/projects"
                  className="font-nav text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)] border-b border-[var(--foreground)] pb-1"
                >
                  View All Projects
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Philosophy / Pull Quote */}
        <section className="bg-[var(--deflo-primary)] py-24 md:py-32">
          <div className="mx-auto max-w-[800px] px-6 text-center md:px-10">
            <Reveal direction="none" duration={1200}>
              <blockquote>
                <p className="font-display text-3xl font-thin leading-snug text-white md:text-4xl lg:text-5xl">
                  &ldquo;Every space tells a story. We help you write yours.&rdquo;
                </p>
              </blockquote>
              <p className="mt-6 font-nav text-[11px] uppercase tracking-[0.2em] text-white/60">
                Sarah &amp; Jeff DeFlo
              </p>
            </Reveal>
          </div>
        </section>

        {/* Services — icon grid */}
        <section className="border-t border-[var(--deflo-rule-light)] bg-[var(--background)]">
          <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-32">
            <Reveal direction="up" className="mb-16 max-w-xl">
              <p className="font-nav mb-4 text-[11px] uppercase tracking-[0.2em] text-[var(--deflo-text-caption)]">
                What We Do
              </p>
              <h2 className="font-display text-4xl font-thin leading-[1.1] text-[var(--foreground)] md:text-5xl">
                Services
              </h2>
              <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-[var(--deflo-text-secondary)]">
                From concept to completion, we offer a full spectrum of design
                services tailored to your vision.
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {services.map((service, i) => (
                <Reveal key={service.label} direction="up" delay={i * 80} distance={20} className="flex flex-col items-center text-center">
                  <div className="mb-4 h-20 w-20 md:h-24 md:w-24">
                    <Image
                      src={service.icon}
                      alt=""
                      width={96}
                      height={96}
                      className="h-full w-full object-contain"
                      style={{
                        filter: service.invert
                          ? "invert(1) sepia(1) saturate(1.2) hue-rotate(-25deg) brightness(0.7)"
                          : "sepia(1) saturate(1.2) hue-rotate(-25deg) brightness(0.7)",
                      }}
                    />
                  </div>
                  <span className="font-nav text-[11px] uppercase tracking-[0.15em] text-[var(--foreground)]">
                    {service.label}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Full-bleed image break */}
        <section className="relative h-[60vh] w-full overflow-hidden bg-[var(--deflo-primary)] md:h-[70vh]">
          <ParallaxImage
            src="/portfolio/craftsman-bungalow-34.jpg"
            alt="Craftsman kitchen with globe pendants and soapstone countertops"
            className="absolute inset-0 h-full w-full object-cover"
            speed={0.35}
          />
        </section>

        <DefloContactSection />
      </main>
    </div>
  );
}
