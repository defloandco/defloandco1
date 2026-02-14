"use client";

import Link from "next/link";
import { useState } from "react";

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
                className={`font-nav block border-b border-black/5 px-5 py-3 text-[0.68rem] uppercase tracking-[0.2em] transition hover:bg-transparent hover:text-white ${
                  link.href === "/our-team" ? "bg-white/10 text-[#f4ddd4]" : "text-white"
                }`}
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

export default function DefloOurTeamPage() {
  const [menuOpen, setMenuOpen] = useState(false);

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
                    active={item.label === "The Studio"}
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
        <section className="relative flex min-h-[calc(100dvh-80px)] items-center justify-center overflow-hidden">
          <img
            src="https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_01.jpeg"
            alt="DeFlo & Co Team"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10 px-5 text-center text-white">
            <h1 className="font-display text-5xl font-normal tracking-[0.06em] md:text-6xl">
              OUR TEAM
            </h1>
            <p className="mt-5 text-lg text-white/90 md:text-xl">
              Meet the visionaries behind DeFlo &amp; Co
            </p>
          </div>
        </section>

        <section className="grid min-h-screen grid-cols-1 md:grid-cols-2">
          <div
            className="group relative min-h-[440px] overflow-hidden"
          >
            <div
              className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://defloandco.com/wp-content/uploads/2025/07/sarah.jpg')",
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-black/10 transition duration-500 group-hover:bg-black/0" />
          </div>
          <div className="relative flex items-center bg-white px-6 py-16 md:px-14 lg:px-16">
            <div className="relative mx-auto max-w-[680px] border-l border-[#d9ccc5] pl-8">
              <span className="font-display absolute -left-2 -top-8 text-6xl text-[#d7c5bc]">
                &ldquo;
              </span>
              <h2 className="font-display text-5xl font-normal text-[#2c2c2c]">
                SARAH DEFLORIO
              </h2>
              <h3 className="mt-2 font-display text-xl tracking-[2px] text-[#8a5648]">
                CREATIVE DIRECTOR
              </h3>
              <p className="mt-10 text-lg leading-8 text-[#666666]">
                Sarah&apos;s journey in design began with her studies in architecture, where she
                developed a deep appreciation for spatial relationships and the profound impact of
                thoughtful design on human experience. Her travels through Europe exposed her to
                centuries of craftsmanship and timeless design principles that continue to
                influence her work today.
                <br />
                <br />
                As Creative Director, Sarah brings a unique blend of architectural precision and
                artistic vision to every project. Her philosophy centers on creating spaces that
                not only reflect current aesthetics but also possess the timeless quality to evolve
                gracefully with her clients&apos; lives. She believes that true luxury lies in the
                details - from the perfect proportion of a room to the careful selection of each
                material and finish.
                <br />
                <br />
                Sarah&apos;s approach is deeply collaborative, working closely with clients to
                understand their stories, dreams, and aspirations. This personal connection allows
                her to translate abstract concepts into tangible, beautiful spaces that feel both
                sophisticated and intimately personal.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[linear-gradient(180deg,#8a5648_0%,#835043_100%)] px-6 py-20 text-center md:px-14 lg:px-16">
          <div className="mx-auto max-w-[800px]">
            <span className="font-display text-5xl leading-none text-white/40">&ldquo;</span>
            <h3 className="font-display mt-3 text-3xl font-normal text-white md:text-[2.2rem]">
              &quot;Design is not just about creating beautiful spaces; it&apos;s about crafting
              environments that enhance the way we live, work, and connect with one another.&quot;
            </h3>
            <p className="mt-8 text-lg leading-7 text-white/90">
              Sarah&apos;s design philosophy is rooted in the belief that every space should tell a
              story. Her meticulous attention to detail and commitment to quality ensures that each
              project becomes a lasting legacy for her clients.
            </p>
            <p className="mt-6 font-nav text-[0.72rem] uppercase tracking-[0.26em] text-white/70">
              Sarah Deflorio
            </p>
          </div>
        </section>

        <section className="grid min-h-screen grid-cols-1 md:grid-cols-2">
          <div className="relative flex items-center bg-[#f4f1ed] px-6 py-16 md:order-1 md:px-14 lg:px-16">
            <div className="relative mx-auto max-w-[680px] border-l border-[#cfbeb4] pl-8">
              <span className="font-display absolute -left-2 -top-8 text-6xl text-[#ccb9af]">
                &ldquo;
              </span>
              <h2 className="font-display text-5xl font-normal text-[#2c2c2c]">JEFF DEFLORIO</h2>
              <h3 className="mt-2 font-display text-xl tracking-[2px] text-[#8a5648]">
                DESIGN PARTNER
              </h3>
              <p className="mt-10 text-lg leading-8 text-[#666666]">
                Jeff&apos;s extensive background in construction and project management brings a
                unique perspective to the design process. Having worked on projects across the
                globe, from intimate residential spaces to large-scale commercial developments, he
                understands the intricate balance between creative vision and practical execution.
                <br />
                <br />
                His travels and diverse cultural experiences have shaped his understanding of how
                different societies approach space, light, and functionality. This global
                perspective allows him to bring innovative solutions and fresh ideas to every
                project, always with an eye toward sustainability and long-term value.
                <br />
                <br />
                As Design Partner, Jeff ensures that every creative concept can be successfully
                realized, managing complex timelines, coordinating with skilled craftsmen, and
                maintaining the highest standards of quality throughout the construction process.
                His technical expertise combined with his artistic sensibilities makes him an
                invaluable part of the DeFlo &amp; Co team.
              </p>
            </div>
          </div>
          <div
            className="group relative min-h-[440px] overflow-hidden md:order-2"
          >
            <div
              className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://defloandco.com/wp-content/uploads/2025/07/jeff.jpg')",
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-black/10 transition duration-500 group-hover:bg-black/0" />
          </div>
        </section>

        <section className="bg-[linear-gradient(180deg,#98704c_0%,#906746_100%)] px-6 py-20 text-center md:px-14 lg:px-16">
          <div className="mx-auto max-w-[800px]">
            <span className="font-display text-5xl leading-none text-white/40">&ldquo;</span>
            <h3 className="font-display mt-3 text-3xl font-normal text-white md:text-[2.2rem]">
              &quot;Great design happens when creative vision meets flawless execution. Every project
              is an opportunity to push boundaries while honoring timeless principles.&quot;
            </h3>
            <p className="mt-8 text-lg leading-7 text-white/90">
              Jeff&apos;s global experience and technical expertise ensure that every DeFlo &amp; Co
              project is executed with precision, innovation, and an unwavering commitment to
              excellence.
            </p>
            <p className="mt-6 font-nav text-[0.72rem] uppercase tracking-[0.26em] text-white/70">
              Jeff Deflorio
            </p>
          </div>
        </section>

        <section className="bg-[radial-gradient(circle_at_top,#f9f5f1_0%,#ffffff_45%)] px-6 py-24 text-center md:px-14 lg:px-16">
          <div className="mx-auto max-w-[1000px]">
            <h2 className="font-display text-4xl tracking-[0.04em] text-[#2c2c2c] md:text-5xl">
              TOGETHER, WE CREATE MAGIC
            </h2>
            <p className="mt-10 text-xl leading-9 text-[#666666]">
              Sarah and Jeff&apos;s partnership represents the perfect fusion of creative vision and
              technical mastery. Together, they have built DeFlo &amp; Co into a studio known for
              creating interiors that are not just beautiful, but deeply meaningful and expertly
              crafted.
            </p>
          </div>
        </section>

        <ContactSection />
      </main>
    </div>
  );
}
