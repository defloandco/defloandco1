"use client";

/** Our Process view (`/our-process`). Six-step design process with alternating image/text layout. */

import Image from "next/image";
import { DefloContactSection } from "@/app/components/deflo-contact-section";
import { DefloNavbar } from "@/app/components/deflo-navbar";

/** Content model for each process milestone section. */
type ProcessStep = {
  number: string;
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
  imageSide?: "left" | "right";
};

/** Ordered process milestones displayed on the process page. */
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

/** Renders a single process milestone as either text-only or text + image layout. */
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
        <div className="relative h-[500px] overflow-hidden">
          <Image
            src={step.image}
            alt={step.imageAlt || ""}
            fill
            sizes="(max-width: 1024px) 100vw, 400px"
            className="object-cover object-center"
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
        <div className="relative h-[500px] overflow-hidden">
          <Image
            src={step.image}
            alt={step.imageAlt || ""}
            fill
            sizes="(max-width: 1024px) 100vw, 400px"
            className="object-cover object-center"
          />
        </div>
      ) : null}
    </article>
  );
}

/** Process overview view for the `/our-process` route. */
export default function DefloOurProcessPage() {
  return (
    <div className="bg-white text-[#2c2c2c]">
      <DefloNavbar />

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
            <track kind="captions" />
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
              <h1 className="font-display text-[4rem] font-bold leading-[0.94] text-black md:text-[6.5rem] lg:text-[7rem]">
                THE
                <br />
                PROCESS OF
                <br />
                CRAFTING
              </h1>
            </div>
            <div className="overflow-hidden rounded-sm shadow-2xl shadow-black/10">
              <Image
                src="https://defloandco.com/wp-content/uploads/2025/07/best-interior-design-firm06.jpg"
                alt="Interior construction process"
                width={700}
                height={500}
                sizes="(max-width: 1024px) 100vw, 50vw"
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

        <DefloContactSection />
      </main>
    </div>
  );
}
