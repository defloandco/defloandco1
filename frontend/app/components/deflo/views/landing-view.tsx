"use client";

import { useRef, useState } from "react";

type GalleryItem = {
  image: string;
  alt: string;
  title: string;
};

type ServiceItem = {
  icon: string;
  title: string;
  description: string;
};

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

const sliderItems: GalleryItem[] = [
  {
    image:
      "https://defloandco.com/wp-content/uploads/2025/07/Beverley-hills-interior-design_31.jpeg",
    alt: "Craftsman Bungalow Interior",
    title: "Craftsman Bungalow",
  },
  {
    image:
      "https://defloandco.com/wp-content/uploads/2025/07/Beverley-hills-interior-design_07.jpeg",
    alt: "Craftsman Bungalow",
    title: "Craftsman Bungalow",
  },
  {
    image:
      "https://defloandco.com/wp-content/uploads/2025/07/Beverley-hills-interior-design_40.jpeg",
    alt: "Craftsman Bungalow",
    title: "Craftsman Bungalow",
  },
  {
    image:
      "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_17.jpeg",
    alt: "Sunset Park Residence",
    title: "Sunset Park Residence",
  },
  {
    image: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_30.jpeg",
    alt: "Chateau Marmont",
    title: "Chateau Marmont",
  },
  {
    image:
      "https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_28.jpeg",
    alt: "Toy Factory Loft",
    title: "Toy Factory Loft",
  },
  {
    image:
      "https://defloandco.com/wp-content/uploads/2025/07/venice-beach/venice-beach-interior-design_20.webp",
    alt: "Venice Beach House",
    title: "Venice Beach House",
  },
];

const leftServices: ServiceItem[] = [
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-icons01.png",
    title: "Residential and Commercial Design",
    description:
      "Tailored design solutions for homes, new spaces, and commercial projects.",
  },
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-icons03.png",
    title: "Custom Furniture Design",
    description: "Unique, handcrafted pieces to perfectly complement your space.",
  },
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-icons05.png",
    title: "Curb Appeal Enhancements",
    description: "Transform exteriors for a striking first impression.",
  },
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-icons07.png",
    title: "Art Curation",
    description:
      "Expert selection and placement of art to elevate your interiors.",
  },
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-icons09.png",
    title: "Project Management",
    description: "From start to finish, we handle every step of the process.",
  },
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/historic.png",
    title: "Historical Restorations",
    description:
      "Preserving and revitalizing historic details with care and precision.",
  },
];

const rightServices: ServiceItem[] = [
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-icons02.png",
    title: "Space Planning and Renovations",
    description:
      "Thoughtful layouts and seamless renovations to maximize functionality and style.",
  },
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-icons04.png",
    title: "Hardscape Design",
    description: "Expertly crafted layouts to enhance outdoor areas.",
  },
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-icons06.png",
    title: "Bespoke Environments",
    description: "Personalized spaces designed to reflect your unique style.",
  },
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-icons08.png",
    title: "Lighting Design",
    description:
      "Expertly designed lighting solutions to enhance ambiance and functionality.",
  },
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-icons10.png",
    title: "Color Consulting",
    description:
      "Professional color guidance to create harmonious and impactful spaces.",
  },
  {
    icon: "https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-icons08.png",
    title: "Outdoor Space Coordination",
    description: "Seamless integration of indoor and outdoor living spaces.",
  },
];

const socialTop = ["Pinterest", "Facebook", "Instagram", "Houzz"];
const socialBottom = ["Careers", "Press", "Newsletter", "Chronicles"];

function isDropdownItem(item: NavDropdownItem | NavDirectItem): item is NavDropdownItem {
  return "links" in item;
}

function ServiceColumn({ items }: { items: ServiceItem[] }) {
  return (
    <div className="space-y-9">
      {items.map((service) => (
        <article key={service.title} className="flex gap-4">
          <img
            src={service.icon}
            alt={service.title}
            className="mt-1 h-10 w-10 shrink-0 object-contain"
            loading="lazy"
          />
          <div>
            <h3 className="font-display text-[1.15rem] tracking-wide text-white">
              {service.title}
            </h3>
            <p className="mt-1 max-w-md text-sm leading-6 text-white/90">
              {service.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

function Dropdown({
  label,
  links,
}: {
  label: string;
  links: NavLinkItem[];
}) {
  return (
    <div className="group relative -my-2 py-2">
      <button
        type="button"
        className="font-nav text-xs uppercase tracking-[0.28em] text-[#f5f5f0] transition hover:text-[#c4b5a5]"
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

export default function DefloReplicaPage() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollByCards = (direction: "left" | "right") => {
    if (!sliderRef.current) {
      return;
    }

    const amount = sliderRef.current.clientWidth * 0.8;
    sliderRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-white text-[#2c2c2c]">
      <nav className="sticky top-0 z-40 border-b border-black/15 bg-[#844b40]">
        <div className="mx-auto flex w-full max-w-[1350px] items-center justify-between px-5 py-5 md:px-8 lg:px-12">
          <a href="#" className="block w-[168px] shrink-0 md:w-[220px]">
            <img
              src="https://defloandco.com/wp-content/uploads/2025/07/deflo-and-co-logo-interior-design-firm.png"
              alt="DeFlo & Co"
              className="w-full object-contain"
            />
          </a>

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
                  <Dropdown key={item.label} label={item.label} links={item.links} />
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
        <section className="relative min-h-[calc(100dvh-80px)] w-full overflow-hidden">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="https://defloandco.com/wp-content/uploads/2025/07/interior-design-firm-portfolio.mp4"
            muted
            autoPlay
            loop
            playsInline
            preload="auto"
            poster="https://defloandco.com/wp-content/uploads/2025/07/Beverley-hills-interior-design_32.jpeg"
          />
          <div className="absolute inset-0 bg-black/18" />
        </section>

        <section className="mx-auto grid w-full max-w-[1350px] gap-6 px-5 py-14 md:grid-cols-2 md:px-8 lg:px-12">
          <article className="group relative overflow-hidden">
            <img
              src="https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_17.jpeg"
              alt="Chateau Marmont"
              className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <p className="absolute bottom-4 left-4 font-display text-2xl uppercase tracking-[0.16em] text-white drop-shadow">
              Chateau Marmont
            </p>
          </article>

          <article className="space-y-5">
            <h2 className="font-display text-4xl uppercase tracking-[0.18em] text-[#2c2c2c] md:text-5xl">
              Featured Projects
            </h2>
            <div className="group relative overflow-hidden">
              <img
                src="https://defloandco.com/wp-content/uploads/2025/07/Beverley-hills-interior-design_15.jpeg"
                alt="Craftsman Bungalow"
                className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <p className="absolute bottom-4 left-4 font-display text-2xl uppercase tracking-[0.16em] text-white drop-shadow">
                Craftsman Bungalow
              </p>
            </div>
          </article>
        </section>

        <section className="relative mx-auto w-full max-w-[1460px] px-4 py-4 md:px-7 lg:px-12">
          <button
            type="button"
            className="absolute left-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 rounded-full border border-white/50 bg-transparent text-2xl text-white transition hover:border-white/70 md:grid md:place-items-center"
            onClick={() => scrollByCards("left")}
            aria-label="Previous"
          >
            &#8249;
          </button>
          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-3"
          >
            {sliderItems.map((item) => (
              <article
                key={item.image}
                className="group relative w-[86vw] shrink-0 snap-center overflow-hidden sm:w-[63vw] md:w-[42vw] lg:w-[30vw]"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-[440px] w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/55 via-black/0 to-transparent p-5 opacity-0 transition group-hover:opacity-100">
                  <p className="font-display text-xl uppercase tracking-[0.14em] text-white">
                    {item.title}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <button
            type="button"
            className="absolute right-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 rounded-full border border-white/50 bg-transparent text-2xl text-white transition hover:border-white/70 md:grid md:place-items-center"
            onClick={() => scrollByCards("right")}
            aria-label="Next"
          >
            &#8250;
          </button>
        </section>

        <section className="mx-auto grid w-full max-w-[1350px] items-center gap-8 px-5 py-16 md:grid-cols-2 md:px-8 lg:px-12">
          <article>
            <h2 className="font-display text-4xl uppercase tracking-[0.18em] text-[#2c2c2c] md:text-5xl">
              The Art Of Interior Design
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#2c2c2c]">
              We specialize in creating personalized interior designs through a
              multidisciplinary approach, tailored to meet each client&apos;s needs.
              Our work highlights the transformative impact of thoughtful design,
              where aesthetics meet functionality.
            </p>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#2c2c2c]">
              We take a holistic approach, focusing on human-centered experiences
              and meaningful storytelling.
            </p>
          </article>
          <img
            src="https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_40.jpeg"
            alt="Chateau Marmont interior"
            className="h-[420px] w-full object-cover"
          />
        </section>

        <section className="mx-auto grid w-full max-w-[1350px] gap-6 px-5 py-8 md:grid-cols-2 md:px-8 lg:px-12">
          <article className="group relative overflow-hidden">
            <img
              src="https://defloandco.com/wp-content/uploads/2025/07/best-interior-design-firm05.jpg"
              alt="Bespoke wood floors"
              className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <p className="absolute bottom-4 left-4 font-display text-2xl uppercase tracking-[0.16em] text-white drop-shadow">
              Bespoke Wood Floors
            </p>
          </article>

          <article className="space-y-5">
            <h2 className="font-display text-4xl uppercase tracking-[0.18em] text-[#2c2c2c] md:text-5xl">
              The Curated Collection
            </h2>
            <div className="group relative overflow-hidden">
              <img
                src="https://defloandco.com/wp-content/uploads/2025/07/best-interior-design-firm04.jpg"
                alt="Handcrafted Plaster Finishes"
                className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <p className="absolute bottom-4 left-4 font-display text-2xl uppercase tracking-[0.16em] text-white drop-shadow">
                Handcrafted Plaster Finishes
              </p>
            </div>
          </article>
        </section>

        <section className="mx-auto w-full max-w-[1350px] px-5 pb-8 pt-8 md:px-8 lg:px-12">
          <article className="relative overflow-hidden">
            <img
              src="https://defloandco.com/wp-content/uploads/2025/07/best-interior-design-firm03.jpg"
              alt="Bespoke Vanity"
              className="h-[460px] w-full object-cover md:h-[540px]"
            />
            <p className="absolute bottom-5 left-5 font-display text-2xl uppercase tracking-[0.16em] text-white drop-shadow md:text-3xl">
              Bespoke Vanity
            </p>
          </article>
        </section>

        <section
          id="services"
          className="mx-auto w-full max-w-[1350px] bg-[#98704c] px-5 py-16 md:px-8 lg:px-12"
        >
          <h2 className="font-display text-center text-4xl uppercase tracking-[0.18em] text-white md:text-5xl">
            Services
          </h2>
          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <ServiceColumn items={leftServices} />
            <ServiceColumn items={rightServices} />
          </div>
        </section>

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
      </main>
    </div>
  );
}
