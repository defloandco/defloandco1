/**
 * Seed Sanity with existing static data and images.
 * Run with: npx sanity exec scripts/seed-sanity.ts --with-user-token
 */
import { createClient } from "@sanity/client";
import { createReadStream } from "fs";
import path from "path";

const client = createClient({
  projectId: "66dovfnn",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_AUTH_TOKEN,
});

const PUBLIC = path.resolve(__dirname, "../public");

async function uploadImage(filePath: string, alt: string) {
  const fullPath = path.join(PUBLIC, filePath);
  const filename = path.basename(filePath);
  console.log(`  Uploading ${filename}...`);
  try {
    const asset = await client.assets.upload("image", createReadStream(fullPath), {
      filename,
    });
    return {
      _type: "image" as const,
      alt,
      asset: { _type: "reference" as const, _ref: asset._id },
    };
  } catch (err: any) {
    console.warn(`  ⚠ Skipped ${filename}: ${err.message}`);
    return null;
  }
}

// ── Projects ──────────────────────────────────────────────

const projects = [
  {
    slug: "chateau-marmont",
    title: "Chateau Marmont",
    subtitle: "Iconic Hollywood Luxury",
    hero: { src: "/portfolio/chateau-marmont/hero.jpg", alt: "Chateau Marmont luxury hotel renovation" },
    overviewTitle: "A Legendary Renovation",
    overviewParagraphs: [
      "The Chateau Marmont project represents one of our most prestigious undertakings — breathing new life into Hollywood's most iconic boutique hotel while preserving its legendary character and timeless appeal. This renovation required a delicate balance of honoring the property's storied past while introducing contemporary luxury that meets today's discerning standards.",
      "Our approach focused on enhancing the property's inherent glamour while improving functionality and comfort. Every design decision was made with respect for the hotel's architectural heritage and its place in Hollywood history, ensuring that the renovation would complement rather than compete with the building's storied legacy.",
    ],
    details: [
      { label: "Location", value: "West Hollywood, CA" },
      { label: "Project Type", value: "Luxury Hotel Renovation" },
      { label: "Built", value: "1929 / Renovated 2024" },
      { label: "Size", value: "Historic Hotel Complex" },
    ],
    gallery: [
      { src: "/portfolio/chateau-marmont/Chateau-marmont_02.jpeg", alt: "Chateau Marmont interior" },
      { src: "/portfolio/chateau-marmont/Chateau-marmont_04.jpeg", alt: "Chateau Marmont detail" },
      { src: "/portfolio/chateau-marmont/Chateau-marmont_06.jpeg", alt: "Chateau Marmont living space" },
      { src: "/portfolio/chateau-marmont/Chateau-marmont_07.jpeg", alt: "Chateau Marmont room" },
      { src: "/portfolio/chateau-marmont/Chateau-marmont_09.jpeg", alt: "Chateau Marmont suite" },
      { src: "/portfolio/chateau-marmont/Chateau-marmont_10.jpeg", alt: "Chateau Marmont full view" },
      { src: "/portfolio/chateau-marmont/Chateau-marmont_13.jpeg", alt: "Chateau Marmont bathroom" },
      { src: "/portfolio/chateau-marmont/Chateau-marmont_15.jpeg", alt: "Chateau Marmont dining" },
      { src: "/portfolio/chateau-marmont/Chateau-marmont_17.jpeg", alt: "Chateau Marmont details" },
      { src: "/portfolio/chateau-marmont/Chateau-marmont_18.jpeg", alt: "Chateau Marmont lounge" },
      { src: "/portfolio/chateau-marmont/Chateau-marmont_19.jpeg", alt: "Chateau Marmont final view" },
    ],
    philosophyTitle: "Hollywood Legend",
    philosophyQuote:
      "Working on the Chateau Marmont was like touching a piece of Hollywood history. Our goal was to honor its legendary status while creating spaces that feel fresh and relevant for today's discerning guests. Every detail was carefully considered to maintain the property's iconic character.",
    philosophyAttribution: "Sarah DeFlo, Creative Director",
    order: 1,
  },
  {
    slug: "toy-factory-loft",
    title: "Toy Factory Loft",
    subtitle: "Industrial Transformation",
    hero: { src: "/portfolio/toy-factory-loft/hero.jpeg", alt: "Toy Factory Loft industrial conversion" },
    overviewTitle: "Industrial Elegance",
    overviewParagraphs: [
      "This former toy factory transformed into a sophisticated urban loft represents the perfect marriage of industrial heritage and contemporary luxury. Our design approach celebrated the building's manufacturing history while creating refined living spaces that meet the demands of modern urban life.",
      "Exposed brick walls, steel beams, and concrete floors provide an authentic industrial backdrop, while carefully curated furnishings and thoughtful lighting create warmth and sophistication. The result is a space that honors its past while embracing a luxurious future.",
    ],
    details: [
      { label: "Location", value: "Downtown Arts District" },
      { label: "Project Type", value: "Industrial Loft Conversion" },
      { label: "Built", value: "1946 / Converted 2024" },
      { label: "Size", value: "3,200 sq ft" },
    ],
    gallery: [
      { src: "/portfolio/toy-factory-loft/toy-factory-loft-interior-design_02.jpeg", alt: "Toy Factory Loft interior" },
      { src: "/portfolio/toy-factory-loft/toy-factory-loft-interior-design_03.jpeg", alt: "Toy Factory Loft detail" },
      { src: "/portfolio/toy-factory-loft/toy-factory-loft-interior-design_10.jpeg", alt: "Toy Factory Loft living space" },
      { src: "/portfolio/toy-factory-loft/toy-factory-loft-interior-design_05.jpeg", alt: "Toy Factory Loft kitchen" },
      { src: "/portfolio/toy-factory-loft/toy-factory-loft-interior-design_13.jpeg", alt: "Toy Factory Loft bedroom" },
      { src: "/portfolio/toy-factory-loft/toy-factory-loft-interior-design_14.jpeg", alt: "Toy Factory Loft full view" },
      { src: "/portfolio/toy-factory-loft/toy-factory-loft-interior-design_15.jpeg", alt: "Toy Factory Loft upper level" },
    ],
    philosophyTitle: "Industrial Heritage",
    philosophyQuote:
      "This project challenged us to honor the building's industrial past while creating a space that feels luxurious and livable. We preserved the authentic elements that tell the story of its history while introducing contemporary comfort and sophisticated design that elevates the everyday experience.",
    philosophyAttribution: "Jeff DeFlo, Design Partner",
    order: 2,
  },
  {
    slug: "sunset-park",
    title: "Sunset Park Residence",
    subtitle: "Modern California Elegance",
    hero: { src: "/portfolio/sunset-park/hero.jpg", alt: "Sunset Park Residence elegant living space" },
    overviewTitle: "Modern California Elegance",
    overviewParagraphs: [
      "This stunning residence embodies modern California living with a thoughtful blend of contemporary design and timeless elegance. Each space flows seamlessly into the next, creating harmonious living environments that reflect both sophistication and comfort.",
      "The design emphasizes natural light and indoor-outdoor integration, featuring carefully curated materials and furnishings that create an elevated sense of warmth and sophistication throughout the residence.",
    ],
    details: [
      { label: "Location", value: "Sunset Park, Santa Monica" },
      { label: "Project Type", value: "Residential Design" },
      { label: "Completion", value: "2024" },
      { label: "Size", value: "3,200 sq ft" },
    ],
    gallery: [
      { src: "/portfolio/sunset-park/sunset-park-residence-interior-design-project_02.jpeg", alt: "Sunset Park living room" },
      { src: "/portfolio/sunset-park/sunset-park-residence-interior-design-project_05.jpeg", alt: "Sunset Park kitchen" },
      { src: "/portfolio/sunset-park/sunset-park-residence-interior-design-project_10.jpeg", alt: "Sunset Park dining space" },
      { src: "/portfolio/sunset-park/sunset-park-residence-interior-design-project_15.jpeg", alt: "Sunset Park bedroom" },
      { src: "/portfolio/sunset-park/sunset-park-residence-interior-design-project_20.jpeg", alt: "Sunset Park living area" },
      { src: "/portfolio/sunset-park/sunset-park-residence-interior-design-project_01.jpeg", alt: "Sunset Park full view" },
      { src: "/portfolio/sunset-park/sunset-park-residence-interior-design-project_30.jpeg", alt: "Sunset Park outdoor area" },
      { src: "/portfolio/sunset-park/sunset-park-residence-interior-design-project_35.jpeg", alt: "Sunset Park interior detail" },
      { src: "/portfolio/sunset-park/sunset-park-residence-interior-design-project_38.jpeg", alt: "Sunset Park kitchen detail" },
      { src: "/portfolio/sunset-park/sunset-park-residence-interior-design-project_41.jpeg", alt: "Sunset Park bathroom" },
      { src: "/portfolio/sunset-park/sunset-park-residence-interior-design-project_44.jpeg", alt: "Sunset Park outdoor deck" },
    ],
    philosophyTitle: "California Coastal Living",
    philosophyQuote:
      "This residence celebrates the essence of California living through its seamless integration of indoor and outdoor spaces. Every design choice reflects our commitment to creating environments that enhance daily life while maintaining timeless sophistication.",
    philosophyAttribution: "Sarah DeFlo, Creative Director",
    order: 3,
  },
  {
    slug: "craftsman-bungalow",
    title: "Craftsman Bungalow",
    subtitle: "Ocean Park Historic District",
    hero: { src: "/portfolio/craftsman-bungalow/hero.jpg", alt: "Craftsman Bungalow historic restoration" },
    overviewTitle: "Historic Restoration",
    overviewParagraphs: [
      "This meticulously restored 1920s Craftsman bungalow honors its architectural heritage while introducing contemporary amenities and refined design sensibilities. The project preserves original period details including crown molding, hardwood floors, and built-in cabinetry while creating a sophisticated living environment for modern family life.",
      "Every restoration decision was guided by respect for the home's historic character, combining authentic craftsmanship with contemporary luxury to create a timeless family residence that celebrates both past and present.",
    ],
    details: [
      { label: "Location", value: "Ocean Park Historic District" },
      { label: "Project Type", value: "Historic Restoration" },
      { label: "Built", value: "1923 / Restored 2024" },
      { label: "Size", value: "2,800 sq ft" },
    ],
    gallery: [
      { src: "/portfolio/craftsman-bungalow/ocean-park-craftsman02.jpg", alt: "Craftsman Bungalow interior" },
      { src: "/portfolio/craftsman-bungalow/ocean-park-craftsman03.jpg", alt: "Craftsman Bungalow detail" },
      { src: "/portfolio/craftsman-bungalow/ocean-park-craftsman04.jpg", alt: "Craftsman Bungalow living space" },
      { src: "/portfolio/craftsman-bungalow/ocean-park-craftsman05.jpg", alt: "Craftsman Bungalow kitchen" },
      { src: "/portfolio/craftsman-bungalow/ocean-park-craftsman06.jpg", alt: "Craftsman Bungalow bedroom" },
      { src: "/portfolio/craftsman-bungalow/ocean-park-craftsman07.jpg", alt: "Craftsman Bungalow full view" },
      { src: "/portfolio/craftsman-bungalow/ocean-park-craftsman08.jpg", alt: "Craftsman Bungalow bathroom" },
      { src: "/portfolio/craftsman-bungalow/ocean-park-craftsman09.jpg", alt: "Craftsman Bungalow dining" },
      { src: "/portfolio/craftsman-bungalow/ocean-park-craftsman10.jpg", alt: "Craftsman Bungalow details" },
      { src: "/portfolio/craftsman-bungalow/ocean-park-craftsman11.jpg", alt: "Craftsman Bungalow exterior" },
      { src: "/portfolio/craftsman-bungalow/ocean-park-craftsman12.jpg", alt: "Craftsman Bungalow final view" },
    ],
    philosophyTitle: "Preserving Heritage",
    philosophyQuote:
      "This restoration project challenged us to honor the past while meeting contemporary needs. Every original detail was carefully preserved and restored, creating a home that celebrates its heritage while providing modern comfort and functionality.",
    philosophyAttribution: "Sarah DeFlo, Creative Director",
    order: 4,
  },
  {
    slug: "venice-beach-house",
    title: "Venice Beach House",
    subtitle: "Coastal Contemporary Living",
    hero: { src: "/portfolio/venice-beach/venice-beach-interior-design_02.webp", alt: "Venice Beach House coastal contemporary living" },
    overviewTitle: "Coastal Contemporary Living",
    overviewParagraphs: [
      "This stunning Venice Beach residence captures the essence of Southern California coastal living through its seamless blend of contemporary sophistication and relaxed luxury. Natural light floods through expansive windows, illuminating carefully curated spaces that celebrate both comfort and style.",
      "Every design decision reflects the laid-back elegance of beachside living while maintaining the refined aesthetics expected of modern luxury homes. The result is a sanctuary that feels both effortlessly chic and thoughtfully designed.",
    ],
    details: [
      { label: "Location", value: "Venice Beach, Los Angeles" },
      { label: "Project Type", value: "Coastal Residence" },
      { label: "Completion", value: "2024" },
      { label: "Size", value: "2,900 sq ft" },
    ],
    gallery: [
      { src: "/portfolio/venice-beach/venice-beach-interior-design_05.webp", alt: "Venice Beach House living space" },
      { src: "/portfolio/venice-beach/venice-beach-interior-design_07.webp", alt: "Venice Beach House bathroom" },
      { src: "/portfolio/venice-beach/venice-beach-interior-design_10.webp", alt: "Venice Beach House interior detail" },
      { src: "/portfolio/venice-beach/venice-beach-interior-design_16.webp", alt: "Venice Beach House kitchen" },
      { src: "/portfolio/venice-beach/venice-beach-interior-design_19.webp", alt: "Venice Beach House living area" },
      { src: "/portfolio/venice-beach/venice-beach-interior-design_23.webp", alt: "Venice Beach House full view" },
      { src: "/portfolio/venice-beach/venice-beach-interior-design_26.webp", alt: "Venice Beach House bedroom" },
      { src: "/portfolio/venice-beach/venice-beach-interior-design_32.webp", alt: "Venice Beach House outdoor area" },
      { src: "/portfolio/venice-beach/venice-beach-interior-design_35.webp", alt: "Venice Beach House dining area" },
      { src: "/portfolio/venice-beach/venice-beach-interior-design_38.webp", alt: "Venice Beach House interior view" },
      { src: "/portfolio/venice-beach/venice-beach-interior-design_41.webp", alt: "Venice Beach House final view" },
    ],
    philosophyTitle: "Beachside Elegance",
    philosophyQuote:
      "This Venice Beach residence embodies the perfect balance of coastal relaxation and contemporary sophistication.",
    philosophyAttribution: "Sarah DeFlo, Creative Director",
    order: 5,
  },
];

// ── Blog Posts ─────────────────────────────────────────────

const blogPosts = [
  {
    slug: "early-interior-design",
    title: "The Power of Early Interior Design",
    subtitle: "Transforming Renovations into Timeless Homes",
    hero: { src: "/portfolio/blog/interior-design-sample.png", alt: "The Power of Early Interior Design" },
    excerpt:
      "Embarking on a home renovation is a transformative endeavor — an opportunity to shape not just a structure, but a sanctuary that reflects the very essence of its inhabitants.",
    contentSections: [
      { heading: "The Renovation Journey", paragraphs: ["Embarking on the journey of a home renovation or construction project is a transformative endeavor — an opportunity to shape not just a structure, but a sanctuary that reflects the very essence of its inhabitants. Design-build firms often act as the architects of this broader vision, deftly managing permits, navigating complex city regulations, and ensuring the structural foundation is meticulously crafted."] },
      { heading: "Creative Challenges & Solutions", paragraphs: ["They excel in the technical precision that transforms blueprints into reality, establishing the canvas upon which a home takes form. Yet, the finer strokes of artistry — the textures, colors, and forms that infuse a space with its soul — are often left uncharted, resting in the hands of the homeowner. Herein lies the delicate challenge: selecting the perfect tile that exudes both character and timelessness, balancing trim details to harmonize with the overall aesthetic, or curating a palette of wall colors, rugs, furniture, and lighting that sings in unison."] },
      { heading: "The Designer's Expertise", paragraphs: ["This is where the expertise of an interior designer becomes not merely helpful, but indispensable — a bridge between the pragmatic and the poetic, the technical and the transcendent. With an attuned eye and an innate understanding of design's alchemy, an interior designer brings coherence to chaos, sculpting spaces that resonate deeply with those who inhabit them."] },
      { heading: "Early Space Planning", paragraphs: ["One often-overlooked yet essential aspect of this process is the integration of space planning and furniture selection from the very beginning. To craft a truly cohesive environment, it's vital to consider the flow of your space, the proportions of furniture, and how these elements interact with the architecture before finalizing layouts or room dimensions."] },
      { heading: "Creating Timeless Results", paragraphs: ["Interior design is far more than decoration; it is a dialogue across time, a fusion of heritage and modernity, and a celebration of life's nuances. It transforms a house into a living canvas, a place where beauty serves functionality and every detail tells a story."] },
    ],
    gallery: [
      { src: "/portfolio/blog/deflo-interior-design.png", alt: "DeFlo Interior Design process" },
      { src: "/portfolio/blog/best-la-interior-design-firm.png", alt: "DeFlo & Co project excellence" },
      { src: "/portfolio/blog/sktech.png", alt: "Interior design sketches and planning" },
    ],
    publishedDate: "2025-01-15",
    category: "Design Process",
    author: "DeFlo & Co",
    isFeatured: true,
  },
  {
    slug: "connecting-fan-art",
    title: "Connecting Fan Art and Interior Design",
    subtitle: "A Creative Journey",
    hero: { src: "/portfolio/blog/FREDDIE-copy.jpg", alt: "Connecting Fan Art and Interior Design" },
    excerpt:
      "At its core, interior design is an expression of identity, passion, and creativity — the same principles that shape the world of fan art.",
    contentSections: [
      { heading: "The Art of Creative Expression", paragraphs: ["At its core, interior design is an expression of identity, passion, and creativity — the same principles that shape the world of fan art. Our Dodgers-inspired fan art collection reimagines beloved players as iconic characters: Mookie Betts as Chewbacca, Freddie Freeman as Captain America, Shohei Ohtani as a samurai warrior. Each piece is a vibrant tribute to the players we admire and the characters we cherish."] },
      { heading: "Design as Storytelling", paragraphs: ["But this work is more than just an artistic homage — it's a reflection of how design, whether graphic or spatial, can transform a narrative into a tangible experience. A room, like a piece of art, can evoke emotion, connect us to our passions, and feel deeply personal."] },
      { heading: "Interior Design Inspiration", paragraphs: ["Imagine a Dodgers-inspired room with sleek metallics reminiscent of futuristic armor, deep blues and whites evoking the team's iconic colors, or even bold graphic mural designs spotlighting fan art itself. Graphic design adds texture, depth, and character through custom wall prints, furniture detailing, and subtle accents."] },
      { heading: "Bridging Art and Space", paragraphs: ["Art and design, no matter the medium, go hand-in-hand in celebrating what we love. By combining the bold creativity of fan art with the thoughtful curation of interior design, we craft spaces that spark inspiration and joy."] },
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
    category: "Creative Expression",
    author: "DeFlo & Co",
    isFeatured: false,
  },
  {
    slug: "luxury-on-budget",
    title: "Luxury on a Budget",
    subtitle: "Affordable Ways to Elevate Your Space",
    hero: { src: "/portfolio/blog/nice-interior-design-scaled.png", alt: "Luxury on a Budget interior design" },
    excerpt:
      "Luxury doesn't have to come with a hefty price tag. Strategic design approaches can create sophisticated interiors within any budget.",
    contentSections: [
      { heading: "Invest in Statement Pieces", paragraphs: ["When working within a budget, less is more — but it needs to count. Select one dramatic focal point for each room: a sculptural piece of furniture, bold artwork, or a distinctive lighting fixture. One dramatic item can outweigh a dozen average ones."] },
      { heading: "Incorporate Rich Textures", paragraphs: ["Velvet throws, chunky knit rugs, and metallic finishes in brass or gold instantly elevate a space. Contrast smooth surfaces like glass and marble with tactile materials like linen and wood grain. Consider upcycling existing furniture with fabric updates or fresh paint."] },
      { heading: "Enhance with Lighting", paragraphs: ["Replace basic fixtures with chandeliers, pendant lights, or sculptural floor lamps. Layer overhead, task, and ambient lighting for depth. Warm color temperatures enhance a cozy-yet-luxurious atmosphere."] },
      { heading: "Play with Mirrors and Reflective Surfaces", paragraphs: ["Mirrors are design magic — both affordable and effective. Ornate or geometric frames add character. Metallic trays, glass tables, and glossy finishes capture and bounce light throughout the room."] },
      { heading: "Embrace Nature-Inspired Color Palettes", paragraphs: ["Earthy tones like soft sand, warm terracotta, and forest green create grounding sophistication. Deep ocean blues and golden sunset hues add drama. Repainting walls or furniture is one of the most cost-effective ways to refresh a space."] },
      { heading: "Repurpose and Reimagine", paragraphs: ["Vintage suitcases as side tables, glassware as succulent or candle holders — creativity is the ultimate luxury. Thrift stores, flea markets, and antique shops offer treasures waiting for transformation."] },
    ],
    gallery: [
      { src: "/portfolio/blog/interior-design-done-right.png", alt: "Luxury budget design interior" },
      { src: "/portfolio/blog/lulu.png", alt: "Featured lighting product" },
      { src: "/portfolio/blog/background.png", alt: "Mirror and reflective surfaces in interior design" },
      { src: "/portfolio/blog/interior-design-light.png", alt: "Nature-inspired color palettes" },
      { src: "/portfolio/blog/antique.jpeg", alt: "Antique and repurposed items" },
    ],
    publishedDate: "2025-01-25",
    category: "Design Tips",
    author: "DeFlo & Co",
    isFeatured: false,
  },
  {
    slug: "supporting-community-fires",
    title: "Supporting Our Community After the Eaton and Palisades Fires",
    subtitle: "Together We Rebuild",
    hero: { src: "/portfolio/blog/madre-strong-2.png", alt: "Sierra Madre Strong — community support after fires" },
    excerpt:
      "Tragedy leaves an indelible mark, often in the places we call home. The recent fires have devastated families, and we're here to help rebuild.",
    contentSections: [
      { heading: "The Impact of Tragedy", paragraphs: ["Tragedy leaves an indelible mark, often in the places we call home. The recent Eaton and Palisades fires have devastated families, altering lives and landscapes in ways that are difficult to comprehend. Homes, the very spaces where bonds are nurtured and memories are crafted, have been lost to the flames, leaving many to rebuild not only physical structures but also the emotional foundation of their lives."] },
      { heading: "The Power of Spaces", paragraphs: ["At DeFlo & Co, we deeply believe in the power of spaces to bring comfort, hope, and renewal. While rebuilding after such loss may seem daunting, creating a sanctuary that represents resilience and possibility is a path we are honored to walk with you."] },
      { heading: "Supporting Our Community", paragraphs: ["To further support our community during these difficult times, we have designed a collection of limited-edition shirts with heartfelt contributions in mind. All proceeds from these shirts will go directly to the Sierra Madre Little League, which has generously pledged to donate funds to families affected by the fires."] },
      { heading: "Rebuilding Together", paragraphs: ["If you or someone you know is in need of assistance, be it interior design expertise or a helping hand in creating a nurturing space again, please don't hesitate to reach out. Together, we can rebuild not just homes, but the comfort and beauty they represent."] },
    ],
    gallery: [],
    publishedDate: "2025-01-30",
    category: "Community",
    author: "DeFlo & Co",
    isFeatured: false,
  },
];

// ── Main ───────────────────────────────────────────────────

async function seedProjects() {
  console.log("\n── Seeding Projects ──\n");
  for (const proj of projects) {
    console.log(`Project: ${proj.title}`);

    const heroImage = await uploadImage(proj.hero.src, proj.hero.alt);
    if (!heroImage) {
      console.warn(`  ⚠ Skipping project ${proj.title} — hero image failed`);
      continue;
    }
    const galleryImages = [];
    for (const img of proj.gallery) {
      const uploaded = await uploadImage(img.src, img.alt);
      if (uploaded) {
        galleryImages.push({ ...uploaded, _key: Math.random().toString(36).slice(2, 10) });
      }
    }

    const doc = {
      _id: `project-${proj.slug}`,
      _type: "project",
      title: proj.title,
      slug: { _type: "slug", current: proj.slug },
      subtitle: proj.subtitle,
      hero: heroImage,
      overviewTitle: proj.overviewTitle,
      overviewParagraphs: proj.overviewParagraphs,
      details: proj.details.map((d) => ({
        ...d,
        _type: "object",
        _key: Math.random().toString(36).slice(2, 10),
      })),
      gallery: galleryImages,
      philosophyTitle: proj.philosophyTitle,
      philosophyQuote: proj.philosophyQuote,
      philosophyAttribution: proj.philosophyAttribution,
      order: proj.order,
    };

    await client.createOrReplace(doc);
    console.log(`  ✓ Created ${proj.title}\n`);
  }
}

async function seedBlogPosts() {
  console.log("\n── Seeding Blog Posts ──\n");
  for (const post of blogPosts) {
    console.log(`Blog: ${post.title}`);

    const heroImage = await uploadImage(post.hero.src, post.hero.alt);
    if (!heroImage) {
      console.warn(`  ⚠ Skipping blog post ${post.title} — hero image failed`);
      continue;
    }
    const galleryImages = [];
    for (const img of post.gallery) {
      const uploaded = await uploadImage(img.src, img.alt);
      if (uploaded) {
        galleryImages.push({ ...uploaded, _key: Math.random().toString(36).slice(2, 10) });
      }
    }

    const doc = {
      _id: `blog-${post.slug}`,
      _type: "blogPost",
      title: post.title,
      slug: { _type: "slug", current: post.slug },
      subtitle: post.subtitle,
      hero: heroImage,
      excerpt: post.excerpt,
      contentSections: post.contentSections.map((s) => ({
        _type: "object",
        _key: Math.random().toString(36).slice(2, 10),
        heading: s.heading,
        paragraphs: s.paragraphs,
      })),
      gallery: galleryImages,
      publishedDate: post.publishedDate,
      category: post.category,
      author: post.author,
      isFeatured: post.isFeatured,
    };

    await client.createOrReplace(doc);
    console.log(`  ✓ Created ${post.title}\n`);
  }
}

async function main() {
  console.log("Seeding Sanity with DeFlo & Co content...\n");
  await seedProjects();
  await seedBlogPosts();
  console.log("\n✓ Done! All content seeded.");
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
