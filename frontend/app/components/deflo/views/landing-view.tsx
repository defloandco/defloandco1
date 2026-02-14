"use client";

import { useRef } from "react";
import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";

/** Single item in the horizontal featured project slider. */
type GalleryItem = {
  image: string;
  alt: string;
  title: string;
};

/** Service card content used in the services section columns. */
type ServiceItem = {
  icon: string;
  title: string;
  description: string;
};

/** Featured gallery cards shown in the horizontal slider rail. */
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

/** Services shown in the left column of the services section. */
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

/** Services shown in the right column of the services section. */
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

/** Renders one vertical services column. */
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

/** Main landing view rendered on the homepage (`/`). */
export default function DefloLandingView() {
  const sliderRef = useRef<HTMLDivElement>(null);

  /** Scrolls the slider by ~80% of its visible width in the chosen direction. */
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
      <DefloNavbar logoHref="#" />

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

        <DefloContactSection />
      </main>
    </div>
  );
}
