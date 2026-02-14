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

type ProcessStep = {
  number: string;
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
  imageSide?: "left" | "right";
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

const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovering Your Vision",
    body: "Our journey begins with an in-depth conversation, unveiling your aspirations, budget, and timeline. We carefully listen, weaving your ideas into the foundation of a bespoke plan tailored exclusively to your needs.",
  },
  {
    number: "02",
    title: "Conceptual Design",
    body: "Our experienced team draws upon both historical influences and contemporary innovation to craft initial sketches and layouts. Through collaboration, we refine every detail, ensuring the design harmonizes with your vision and the space's potential.",
    image:
      "https://defloandco.com/wp-content/uploads/2025/07/luxury-interior-design-1.png",
    imageAlt: "Mood board and inspiration wall",
    imageSide: "left",
  },
  {
    number: "03",
    title: "Detailed Design & Approvals",
    body: "With the concept perfected, we bring it to life through meticulous architectural drawings and striking 3D renderings. We also navigate the labyrinth of permitting, ensuring your project transcends compliance and stands as a beacon of excellence.",
    image:
      "https://defloandco.com/wp-content/uploads/2025/07/best-interior-design-firm09.jpg",
    imageAlt: "Material palette and samples",
    imageSide: "right",
  },
  {
    number: "04",
    title: "Curating Expertise",
    body: "We connect you with skilled artisans and contractors, carefully selected for their expertise in your project's unique requirements. A thoughtfully constructed schedule ensures a smooth and efficient journey from concept to completion.",
  },
  {
    number: "05",
    title: "Crafting Excellence",
    body: "Every element of construction is overseen with a discerning eye, ensuring precision, harmony, and adherence to the highest standards. We work side-by-side with contractors, orchestrating a flawless execution of your vision.",
    image:
      "https://defloandco.com/wp-content/uploads/2025/07/best-interior-design-firm08.jpg",
    imageAlt: "Construction planning",
    imageSide: "left",
  },
  {
    number: "06",
    title: "A Celebratory Completion",
    body: "Every element of construction is overseen with a discerning eye, ensuring precision, harmony, and adherence to the highest standards. We work side-by-side with contractors, orchestrating a flawless execution of your vision.",
    image:
      "https://defloandco.com/wp-content/uploads/2025/07/best-interior-design-firm07.jpg",
    imageAlt: "Construction excellence",
    imageSide: "right",
  },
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
                  link.href === "/our-process"
                    ? "bg-white/10 text-[#f4ddd4]"
                    : "text-white"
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

function ProcessStepBlock({ step }: { step: ProcessStep }) {
  if (!step.image) {
    return (
      <article className="mb-20 text-center">
        <div className="inline-flex max-w-[920px] items-start gap-6 text-left">
          <span className="font-display text-8xl leading-[0.8] text-black md:text-[7rem]">
            {step.number}
          </span>
          <div>
            <h3 className="font-display text-4xl italic text-black md:text-5xl">{step.title}</h3>
            <p className="mt-5 text-[1.08rem] font-semibold leading-8 text-[#333333]">
              {step.body}
            </p>
          </div>
        </div>
      </article>
    );
  }

  const isLeft = step.imageSide === "left";

  return (
    <article
      className={`mb-20 grid gap-8 lg:items-start ${isLeft ? "lg:grid-cols-[400px_1fr]" : "lg:grid-cols-[1fr_400px]"}`}
    >
      {isLeft ? (
        <div className="h-[500px] overflow-hidden">
          <img
            src={step.image}
            alt={step.imageAlt}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ) : null}
      <div className="flex items-start gap-6">
        <span className="font-display text-8xl leading-[0.8] text-black md:text-[7rem]">
          {step.number}
        </span>
        <div>
          <h3 className="font-display text-4xl italic text-black md:text-5xl">{step.title}</h3>
          <p className="mt-5 max-w-[650px] text-[1.08rem] font-semibold leading-8 text-[#333333]">
            {step.body}
          </p>
        </div>
      </div>
      {!isLeft ? (
        <div className="h-[500px] overflow-hidden">
          <img
            src={step.image}
            alt={step.imageAlt}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ) : null}
    </article>
  );
}

export default function DefloOurProcessPage() {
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
        <section className="relative min-h-[calc(100dvh-80px)] overflow-hidden">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source
              src="https://defloandco.com/wp-content/uploads/2025/07/best-interior-design-firm.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-80px)] max-w-[1400px] items-end px-6 pb-16 md:px-12 lg:px-16">
            <div className="inline-flex flex-col gap-1 bg-black/30 px-6 py-4 backdrop-blur-[1px]">
              <span className="font-nav text-xs uppercase tracking-[0.28em] text-[#f2e9e4]">
                Crafting Your Legacy
              </span>
              <span className="font-display text-2xl text-white md:text-3xl">
                Elegance and Precision
              </span>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-20 text-center md:px-8">
          <div className="mx-auto max-w-[1400px] px-2">
            <p className="font-display text-[1.65rem] font-semibold uppercase leading-[1.55] tracking-[0.02em] text-[#333333] md:px-10">
              AT DEFLO &amp; CO, WE BELIEVE THAT EVERY PROJECT IS A STORY WAITING TO BE TOLD A
              HARMONIOUS BLEND OF ARTISTRY, INNOVATION, AND PURPOSE. WHETHER CRAFTING BESPOKE
              HOMES, REIMAGINING COMMERCIAL SPACES, OR BREATHING NEW LIFE INTO RENOVATIONS, WE
              TRANSFORM VISIONS INTO TANGIBLE, TIMELESS REALITIES THROUGH A SEAMLESS AND REFINED
              PROCESS.
            </p>
          </div>
        </section>

        <section className="bg-[radial-gradient(circle_at_top_left,#f7f2ee_0%,#ffffff_42%)] px-5 py-20 md:px-8">
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-[4rem] font-bold leading-[0.94] text-black md:text-[6.5rem] lg:text-[7rem]">
                THE
                <br />
                PROCESS OF
                <br />
                CRAFTING
              </h2>
            </div>
            <div className="overflow-hidden rounded-sm shadow-2xl shadow-black/10">
              <img
                src="https://defloandco.com/wp-content/uploads/2025/07/best-interior-design-firm06.jpg"
                alt="Interior construction process"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-20 md:px-8">
          <div className="mx-auto max-w-[1400px]">
            {processSteps.map((step) => (
              <ProcessStepBlock key={step.number} step={step} />
            ))}
          </div>
        </section>

        <ContactSection />
      </main>
    </div>
  );
}
