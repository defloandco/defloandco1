"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ProjectRecord } from "@/lib/project-data";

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

export default function DefloProjectPage({ project }: { project: ProjectRecord }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const fullWidthIndices = useMemo(
    () => (project.gallery.length <= 6 ? new Set([3]) : new Set([5])),
    [project.gallery.length],
  );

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
                return (
                  <Dropdown
                    key={item.label}
                    label={item.label}
                    links={item.links}
                    active={item.label === "Projects"}
                  />
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-nav text-xs uppercase tracking-[0.28em] text-[#f5f5f0] transition hover:text-[#c4b5a5]"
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

        <ContactSection />
      </main>
    </div>
  );
}
