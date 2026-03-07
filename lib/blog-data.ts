/** Image payload used by blog hero and gallery blocks. */
export type BlogImage = {
  src: string;
  alt: string;
};

/** Structured content section for a blog post body. */
export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

/** Canonical blog record shape consumed by UI views. */
export type BlogRecord = {
  slug: string;
  title: string;
  subtitle: string;
  hero: BlogImage;
  excerpt: string;
  contentSections: BlogSection[];
  gallery: BlogImage[];
  publishedDate: string;
  publishedLabel: string;
  category: string;
  author: string;
  isFeatured: boolean;
  previousSlug: string;
  previousLabel: string;
  nextSlug: string;
  nextLabel: string;
};

/** Static blog data — scraped from live site 2026-03-07. */
const posts: BlogRecord[] = [
  {
    slug: "early-interior-design",
    title: "The Power of Early Interior Design",
    subtitle: "Transforming Renovations into Timeless Homes",
    hero: { src: "/portfolio/blog/interior-design-sample.png", alt: "The Power of Early Interior Design" },
    excerpt:
      "Embarking on a home renovation is a transformative endeavor — an opportunity to shape not just a structure, but a sanctuary that reflects the very essence of its inhabitants.",
    contentSections: [
      {
        heading: "The Renovation Journey",
        paragraphs: [
          "Embarking on the journey of a home renovation or construction project is a transformative endeavor — an opportunity to shape not just a structure, but a sanctuary that reflects the very essence of its inhabitants. Design-build firms often act as the architects of this broader vision, deftly managing permits, navigating complex city regulations, and ensuring the structural foundation is meticulously crafted.",
        ],
      },
      {
        heading: "Creative Challenges & Solutions",
        paragraphs: [
          "They excel in the technical precision that transforms blueprints into reality, establishing the canvas upon which a home takes form. Yet, the finer strokes of artistry — the textures, colors, and forms that infuse a space with its soul — are often left uncharted, resting in the hands of the homeowner. Herein lies the delicate challenge: selecting the perfect tile that exudes both character and timelessness, balancing trim details to harmonize with the overall aesthetic, or curating a palette of wall colors, rugs, furniture, and lighting that sings in unison.",
        ],
      },
      {
        heading: "The Designer's Expertise",
        paragraphs: [
          "This is where the expertise of an interior designer becomes not merely helpful, but indispensable — a bridge between the pragmatic and the poetic, the technical and the transcendent. With an attuned eye and an innate understanding of design's alchemy, an interior designer brings coherence to chaos, sculpting spaces that resonate deeply with those who inhabit them.",
        ],
      },
      {
        heading: "Early Space Planning",
        paragraphs: [
          "One often-overlooked yet essential aspect of this process is the integration of space planning and furniture selection from the very beginning. To craft a truly cohesive environment, it's vital to consider the flow of your space, the proportions of furniture, and how these elements interact with the architecture before finalizing layouts or room dimensions.",
        ],
      },
      {
        heading: "Creating Timeless Results",
        paragraphs: [
          "Interior design is far more than decoration; it is a dialogue across time, a fusion of heritage and modernity, and a celebration of life's nuances. It transforms a house into a living canvas, a place where beauty serves functionality and every detail tells a story.",
        ],
      },
    ],
    gallery: [
      { src: "/portfolio/blog/deflo-interior-design.png", alt: "DeFlo Interior Design process" },
      { src: "/portfolio/blog/best-la-interior-design-firm.png", alt: "DeFlo & Co project excellence" },
      { src: "/portfolio/blog/sktech.png", alt: "Interior design sketches and planning" },
    ],
    publishedDate: "2025-01-15",
    publishedLabel: "January 15, 2025",
    category: "Design Process",
    author: "DeFlo & Co",
    isFeatured: true,
    previousSlug: "",
    previousLabel: "",
    nextSlug: "connecting-fan-art",
    nextLabel: "Connecting Fan Art and Interior Design",
  },
  {
    slug: "connecting-fan-art",
    title: "Connecting Fan Art and Interior Design",
    subtitle: "A Creative Journey",
    hero: { src: "/portfolio/blog/FREDDIE-copy.jpg", alt: "Connecting Fan Art and Interior Design" },
    excerpt:
      "At its core, interior design is an expression of identity, passion, and creativity — the same principles that shape the world of fan art.",
    contentSections: [
      {
        heading: "The Art of Creative Expression",
        paragraphs: [
          "At its core, interior design is an expression of identity, passion, and creativity — the same principles that shape the world of fan art. Our Dodgers-inspired fan art collection reimagines beloved players as iconic characters: Mookie Betts as Chewbacca, Freddie Freeman as Captain America, Shohei Ohtani as a samurai warrior. Each piece is a vibrant tribute to the players we admire and the characters we cherish.",
        ],
      },
      {
        heading: "Design as Storytelling",
        paragraphs: [
          "But this work is more than just an artistic homage — it's a reflection of how design, whether graphic or spatial, can transform a narrative into a tangible experience. A room, like a piece of art, can evoke emotion, connect us to our passions, and feel deeply personal.",
        ],
      },
      {
        heading: "Interior Design Inspiration",
        paragraphs: [
          "Imagine a Dodgers-inspired room with sleek metallics reminiscent of futuristic armor, deep blues and whites evoking the team's iconic colors, or even bold graphic mural designs spotlighting fan art itself. Graphic design adds texture, depth, and character through custom wall prints, furniture detailing, and subtle accents.",
        ],
      },
      {
        heading: "Bridging Art and Space",
        paragraphs: [
          "Art and design, no matter the medium, go hand-in-hand in celebrating what we love. By combining the bold creativity of fan art with the thoughtful curation of interior design, we craft spaces that spark inspiration and joy.",
        ],
      },
    ],
    gallery: [
      { src: "/portfolio/blog/TeoWar-copy-scaled.jpg", alt: "Teoscar Hernandez as Warrior" },
      { src: "/portfolio/blog/LuxWolv-copy-scaled.jpg", alt: "Gavin Lux as Wolverine" },
      { src: "/portfolio/blog/muncyhulk-copy-1-scaled.jpg", alt: "Max Muncy as Hulk" },
      { src: "/portfolio/blog/WokieMookie-copy-scaled.jpg", alt: "Mookie Betts as Chewbacca" },
      { src: "/portfolio/blog/WillStorm-copy-scaled.jpg", alt: "Will Smith as Storm Trooper" },
      { src: "/portfolio/blog/ShoTimeSam-copy-scaled.jpg", alt: "Shohei Ohtani as Samurai" },
    ],
    publishedDate: "2025-01-20",
    publishedLabel: "January 20, 2025",
    category: "Creative Expression",
    author: "DeFlo & Co",
    isFeatured: false,
    previousSlug: "early-interior-design",
    previousLabel: "The Power of Early Interior Design",
    nextSlug: "luxury-on-budget",
    nextLabel: "Luxury on a Budget",
  },
  {
    slug: "luxury-on-budget",
    title: "Luxury on a Budget",
    subtitle: "Affordable Ways to Elevate Your Space",
    hero: { src: "/portfolio/blog/nice-interior-design-scaled.png", alt: "Luxury on a Budget interior design" },
    excerpt:
      "Luxury doesn't have to come with a hefty price tag. Strategic design approaches can create sophisticated interiors within any budget.",
    contentSections: [
      {
        heading: "Invest in Statement Pieces",
        paragraphs: [
          "When working within a budget, less is more — but it needs to count. Select one dramatic focal point for each room: a sculptural piece of furniture, bold artwork, or a distinctive lighting fixture. One dramatic item can outweigh a dozen average ones.",
        ],
      },
      {
        heading: "Incorporate Rich Textures",
        paragraphs: [
          "Velvet throws, chunky knit rugs, and metallic finishes in brass or gold instantly elevate a space. Contrast smooth surfaces like glass and marble with tactile materials like linen and wood grain. Consider upcycling existing furniture with fabric updates or fresh paint.",
        ],
      },
      {
        heading: "Enhance with Lighting",
        paragraphs: [
          "Replace basic fixtures with chandeliers, pendant lights, or sculptural floor lamps. Layer overhead, task, and ambient lighting for depth. Warm color temperatures enhance a cozy-yet-luxurious atmosphere.",
        ],
      },
      {
        heading: "Play with Mirrors and Reflective Surfaces",
        paragraphs: [
          "Mirrors are design magic — both affordable and effective. Ornate or geometric frames add character. Metallic trays, glass tables, and glossy finishes capture and bounce light throughout the room.",
        ],
      },
      {
        heading: "Embrace Nature-Inspired Color Palettes",
        paragraphs: [
          "Earthy tones like soft sand, warm terracotta, and forest green create grounding sophistication. Deep ocean blues and golden sunset hues add drama. Repainting walls or furniture is one of the most cost-effective ways to refresh a space.",
        ],
      },
      {
        heading: "Repurpose and Reimagine",
        paragraphs: [
          "Vintage suitcases as side tables, glassware as succulent or candle holders — creativity is the ultimate luxury. Thrift stores, flea markets, and antique shops offer treasures waiting for transformation.",
        ],
      },
    ],
    gallery: [
      { src: "/portfolio/blog/interior-design-done-right.png", alt: "Luxury budget design interior" },
      { src: "/portfolio/blog/lulu.png", alt: "Featured lighting product" },
      { src: "/portfolio/blog/background.png", alt: "Mirror and reflective surfaces in interior design" },
      { src: "/portfolio/blog/interior-design-light.png", alt: "Nature-inspired color palettes" },
      { src: "/portfolio/blog/antique.jpeg", alt: "Antique and repurposed items" },
    ],
    publishedDate: "2025-01-25",
    publishedLabel: "January 25, 2025",
    category: "Design Tips",
    author: "DeFlo & Co",
    isFeatured: false,
    previousSlug: "connecting-fan-art",
    previousLabel: "Connecting Fan Art and Interior Design",
    nextSlug: "supporting-community-fires",
    nextLabel: "Supporting Our Community",
  },
  {
    slug: "supporting-community-fires",
    title: "Supporting Our Community After the Eaton and Palisades Fires",
    subtitle: "Together We Rebuild",
    hero: { src: "/portfolio/blog/madre-strong-2.png", alt: "Sierra Madre Strong — community support after fires" },
    excerpt:
      "Tragedy leaves an indelible mark, often in the places we call home. The recent fires have devastated families, and we're here to help rebuild.",
    contentSections: [
      {
        heading: "The Impact of Tragedy",
        paragraphs: [
          "Tragedy leaves an indelible mark, often in the places we call home. The recent Eaton and Palisades fires have devastated families, altering lives and landscapes in ways that are difficult to comprehend. Homes, the very spaces where bonds are nurtured and memories are crafted, have been lost to the flames, leaving many to rebuild not only physical structures but also the emotional foundation of their lives.",
        ],
      },
      {
        heading: "The Power of Spaces",
        paragraphs: [
          "At DeFlo & Co, we deeply believe in the power of spaces to bring comfort, hope, and renewal. While rebuilding after such loss may seem daunting, creating a sanctuary that represents resilience and possibility is a path we are honored to walk with you.",
        ],
      },
      {
        heading: "Supporting Our Community",
        paragraphs: [
          "To further support our community during these difficult times, we have designed a collection of limited-edition shirts with heartfelt contributions in mind. All proceeds from these shirts will go directly to the Sierra Madre Little League, which has generously pledged to donate funds to families affected by the fires.",
        ],
      },
      {
        heading: "Rebuilding Together",
        paragraphs: [
          "If you or someone you know is in need of assistance, be it interior design expertise or a helping hand in creating a nurturing space again, please don't hesitate to reach out. Together, we can rebuild not just homes, but the comfort and beauty they represent.",
        ],
      },
    ],
    gallery: [],
    publishedDate: "2025-01-30",
    publishedLabel: "January 30, 2025",
    category: "Community",
    author: "DeFlo & Co",
    isFeatured: false,
    previousSlug: "luxury-on-budget",
    previousLabel: "Luxury on a Budget",
    nextSlug: "",
    nextLabel: "",
  },
];

export function getBlogPosts(): BlogRecord[] {
  return posts;
}

export function getBlogPost(slug: string): BlogRecord | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getBlogSlugs(): string[] {
  return posts.map((p) => p.slug);
}
