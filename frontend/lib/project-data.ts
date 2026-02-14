/** Key/value detail rows used in project sidebars. */
export type ProjectDetail = {
  label: string;
  value: string;
};

/** Image payload used for project hero and gallery media. */
export type ProjectImage = {
  src: string;
  alt: string;
};

/** Canonical project record shape consumed by UI views. */
export type ProjectRecord = {
  slug: string;
  title: string;
  subtitle: string;
  hero: ProjectImage;
  overviewTitle: string;
  overviewParagraphs: string[];
  details: ProjectDetail[];
  gallery: ProjectImage[];
  philosophyTitle: string;
  philosophyQuote: string;
  philosophyAttribution: string;
  previousSlug: string;
  previousLabel: string;
  nextSlug: string;
  nextLabel: string;
};

/** Backend API response shape for individual project payloads. */
type BackendProjectPayload = {
  slug: string;
  title: string;
  subtitle: string;
  hero: {
    src: string;
    alt: string;
  };
  overviewTitle: string;
  overviewParagraphs: string[];
  details: ProjectDetail[];
  gallery: Array<ProjectImage & { isFullWidth?: boolean }>;
  philosophyTitle: string;
  philosophyQuote: string;
  philosophyAttribution: string;
  previousSlug: string;
  previousLabel: string;
  nextSlug: string;
  nextLabel: string;
};

/** Local static project catalog keyed by slug for fast fallback lookups. */
export const projectsBySlug: Record<string, ProjectRecord> = {
  "toy-factory-loft": {
    slug: "toy-factory-loft",
    title: "TOY FACTORY LOFT",
    subtitle: "Industrial Transformation",
    hero: {
      src: "https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_17.jpeg",
      alt: "Toy Factory Loft Project",
    },
    overviewTitle: "INDUSTRIAL ELEGANCE",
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
      { src: "https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_02.jpeg", alt: "Toy Factory Loft Interior" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_03.jpeg", alt: "Toy Factory Loft Detail" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_10.jpeg", alt: "Toy Factory Loft Living Space" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_05.jpeg", alt: "Toy Factory Loft Kitchen" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_13.jpeg", alt: "Toy Factory Loft Bedroom" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_14.jpeg", alt: "Toy Factory Loft Full View" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/toy-factory-loft-interior-design_15.jpeg", alt: "Toy Factory Loft Full View" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/../Projects-Deflo/images/toy-factory-loft/toy-factory-loft-interior-design_09.jpeg", alt: "Toy Factory Loft Dining" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/../Projects-Deflo/images/toy-factory-loft/toy-factory-loft-interior-design_10.jpeg", alt: "Toy Factory Loft Details" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/../Projects-Deflo/images/toy-factory-loft/toy-factory-loft-interior-design_11.jpeg", alt: "Toy Factory Loft Workspace" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/../Projects-Deflo/images/toy-factory-loft/toy-factory-loft-interior-design_12.jpeg", alt: "Toy Factory Loft Final" },
    ],
    philosophyTitle: "INDUSTRIAL HERITAGE",
    philosophyQuote:
      "This project challenged us to honor the building's industrial past while creating a space that feels luxurious and livable. We preserved the authentic elements that tell the story of its history while introducing contemporary comfort and sophisticated design that elevates the everyday experience.",
    philosophyAttribution: "Jeff DeFlo, Design Partner",
    previousSlug: "chateau-marmont",
    previousLabel: "Chateau Marmont",
    nextSlug: "sunset-park",
    nextLabel: "Sunset Park Residence",
  },
  "chateau-marmont": {
    slug: "chateau-marmont",
    title: "CHATEAU MARMONT",
    subtitle: "Iconic Hollywood Luxury",
    hero: {
      src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_01.jpeg",
      alt: "Chateau Marmont Project",
    },
    overviewTitle: "A LEGENDARY RENOVATION",
    overviewParagraphs: [
      "The Chateau Marmont project represents one of our most prestigious undertakings - breathing new life into Hollywood's most iconic boutique hotel while preserving its legendary character and timeless appeal. This renovation required a delicate balance of honoring the property's storied past while introducing contemporary luxury that meets today's discerning standards.",
      "Our approach focused on enhancing the property's inherent glamour while improving functionality and comfort. Every design decision was made with respect for the hotel's architectural heritage and its place in Hollywood history, ensuring that the renovation would complement rather than compete with the building's storied legacy.",
    ],
    details: [
      { label: "Location", value: "West Hollywood, CA" },
      { label: "Project Type", value: "Luxury Hotel Renovation" },
      { label: "Built", value: "1929 / Renovated 2024" },
      { label: "Size", value: "Historic Hotel Complex" },
    ],
    gallery: [
      { src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_02.jpeg", alt: "Chateau Marmont Interior" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_04.jpeg", alt: "Chateau Marmont Detail" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_06.jpeg", alt: "Chateau Marmont Living Space" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_07.jpeg", alt: "Chateau Marmont Room" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_09.jpeg", alt: "Chateau Marmont Suite" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_10.jpeg", alt: "Chateau Marmont Full View" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_13.jpeg", alt: "Chateau Marmont Bathroom" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_15.jpeg", alt: "Chateau Marmont Dining" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_17.jpeg", alt: "Chateau Marmont Details" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_18.jpeg", alt: "Chateau Marmont Lounge" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/Chateau-marmont_19.jpeg", alt: "Chateau Marmont Final" },
    ],
    philosophyTitle: "HOLLYWOOD LEGEND",
    philosophyQuote:
      "Working on the Chateau Marmont was like touching a piece of Hollywood history. Our goal was to honor its legendary status while creating spaces that feel fresh and relevant for today's discerning guests. Every detail was carefully considered to maintain the property's iconic character.",
    philosophyAttribution: "Sarah DeFlo, Creative Director",
    previousSlug: "artisanal-ice-cream",
    previousLabel: "Artisanal Ice Cream",
    nextSlug: "toy-factory-loft",
    nextLabel: "Toy Factory Loft",
  },
  "sunset-park": {
    slug: "sunset-park",
    title: "SUNSET PARK RESIDENCE",
    subtitle: "Sunset Park, Santa Monica",
    hero: {
      src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_25.jpeg",
      alt: "Sunset Park Residence - Elegant Living Space",
    },
    overviewTitle: "MODERN CALIFORNIA ELEGANCE",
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
      { src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_02.jpeg", alt: "Sunset Park Residence Living Room" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_05.jpeg", alt: "Sunset Park Residence Kitchen" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_10.jpeg", alt: "Sunset Park Residence Dining Space" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_15.jpeg", alt: "Sunset Park Residence Bedroom" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_20.jpeg", alt: "Sunset Park Residence Living Area" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_01.jpeg", alt: "Sunset Park Residence Full View" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_30.jpeg", alt: "Sunset Park Residence Outdoor Area" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_35.jpeg", alt: "Sunset Park Residence Interior Detail" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_38.jpeg", alt: "Sunset Park Residence Kitchen Detail" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_41.jpeg", alt: "Sunset Park Residence Bathroom" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/sunset-park-residence-interior-design-project_44.jpeg", alt: "Sunset Park Residence Outdoor Deck" },
    ],
    philosophyTitle: "CALIFORNIA COASTAL LIVING",
    philosophyQuote:
      "This residence celebrates the essence of California living through its seamless integration of indoor and outdoor spaces. Every design choice reflects our commitment to creating environments that enhance daily life while maintaining timeless sophistication.",
    philosophyAttribution: "Sarah DeFlo, Creative Director",
    previousSlug: "toy-factory-loft",
    previousLabel: "Toy Factory Loft",
    nextSlug: "craftsman-bungalow",
    nextLabel: "Craftsman Bungalow",
  },
  "craftsman-bungalow": {
    slug: "craftsman-bungalow",
    title: "CRAFTSMAN BUNGALOW",
    subtitle: "Ocean Park Historic District",
    hero: {
      src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman01.jpg",
      alt: "Craftsman Bungalow - Historic Restoration",
    },
    overviewTitle: "HISTORIC RESTORATION",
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
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman02.jpg", alt: "Craftsman Bungalow Interior" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman03.jpg", alt: "Craftsman Bungalow Detail" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman04.jpg", alt: "Craftsman Bungalow Living Space" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman05.jpg", alt: "Craftsman Bungalow Kitchen" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman06.jpg", alt: "Craftsman Bungalow Bedroom" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman07.jpg", alt: "Craftsman Bungalow Full View" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman08.jpg", alt: "Craftsman Bungalow Bathroom" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman09.jpg", alt: "Craftsman Bungalow Dining" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman10.jpg", alt: "Craftsman Bungalow Details" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman11.jpg", alt: "Craftsman Bungalow Exterior" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/ocean-park-images/ocean-park-craftsman12.jpg", alt: "Craftsman Bungalow Final" },
    ],
    philosophyTitle: "PRESERVING HERITAGE",
    philosophyQuote:
      "This restoration project challenged us to honor the past while meeting contemporary needs. Every original detail was carefully preserved and restored, creating a home that celebrates its heritage while providing modern comfort and functionality.",
    philosophyAttribution: "Sarah DeFlo, Creative Director",
    previousSlug: "sunset-park",
    previousLabel: "Sunset Park Residence",
    nextSlug: "venice-beach-house",
    nextLabel: "Venice Beach House",
  },
  "venice-beach-house": {
    slug: "venice-beach-house",
    title: "VENICE BEACH HOUSE",
    subtitle: "Venice Beach, Los Angeles",
    hero: {
      src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_02.webp",
      alt: "Venice Beach House - Coastal Contemporary Living",
    },
    overviewTitle: "COASTAL CONTEMPORARY LIVING",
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
      { src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_05.webp", alt: "Venice Beach House Living Space" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_07.webp", alt: "Venice Beach House Bathroom" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_10.webp", alt: "Venice Beach House Interior Detail" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_16.webp", alt: "Venice Beach House Kitchen" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_19.webp", alt: "Venice Beach House Living Area" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_23.webp", alt: "Venice Beach House Full View" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_26.webp", alt: "Venice Beach House Bedroom" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_32.webp", alt: "Venice Beach House Outdoor Area" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_35.webp", alt: "Venice Beach House Dining Area" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_38.webp", alt: "Venice Beach House Interior View" },
      { src: "https://defloandco.com/wp-content/uploads/2025/07/venice-beach-interior-design_41.webp", alt: "Venice Beach House Final View" },
    ],
    philosophyTitle: "BEACHSIDE ELEGANCE",
    philosophyQuote:
      "This Venice Beach residence embodies the perfect balance of coastal relaxation and contemporary sophistication. Every design choice celebrates the natural beauty of beachside living while creating spaces that feel both luxurious and effortlessly comfortable.",
    philosophyAttribution: "Sarah DeFlo, Creative Director",
    previousSlug: "craftsman-bungalow",
    previousLabel: "Craftsman Bungalow",
    nextSlug: "artisanal-ice-cream",
    nextLabel: "Artisanal Ice Cream",
  },
  "artisanal-ice-cream": {
    slug: "artisanal-ice-cream",
    title: "ARTISANAL ICE CREAM",
    subtitle: "Los Angeles",
    hero: {
      src: "https://defloandco.com/wp-content/themes/Deflo-Theme/Projects-Deflo/images/artisanal-ice-cream/interior-design-artisanal-ice-cream-1.jpg",
      alt: "Artisanal Ice Cream Shop - Colorful Tile Mural",
    },
    overviewTitle: "ARTISAN CRAFTSMANSHIP",
    overviewParagraphs: [
      "This country-inspired ice cream shop blends natural wood tones with exquisite artisan tilework, creating a warm and inviting atmosphere. Every detail celebrates craftsmanship, from the refined texture of the handmade tiles to the beautifully handcrafted ice cream holders imported directly from Italy.",
      "This restaurant exudes the charm of small-town shops in California, blending warmth and character into every detail. The use of weathered wood and vintage accents adds a touch of nostalgia, inviting customers to slow down and savor their ice cream experience.",
    ],
    details: [
      { label: "Location", value: "Los Angeles" },
      { label: "Project Type", value: "Commercial Design" },
      { label: "Completion", value: "2024" },
      { label: "Size", value: "1,200 sq ft" },
    ],
    gallery: [
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/Projects-Deflo/images/artisanal-ice-cream/interior-design-artisanal-ice-cream-2.jpg", alt: "Artisanal Ice Cream Counter Area" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/Projects-Deflo/images/artisanal-ice-cream/interior-design-artisanal-ice-cream-3.jpg", alt: "Artisanal Ice Cream Seating Area" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/Projects-Deflo/images/artisanal-ice-cream/interior-design-artisanal-ice-cream-4.jpg", alt: "Artisanal Ice Cream Rustic Details" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/Projects-Deflo/images/artisanal-ice-cream/interior-design-artisanal-ice-cream-5.jpg", alt: "Artisanal Ice Cream Full Interior View" },
      { src: "https://defloandco.com/wp-content/themes/Deflo-Theme/Projects-Deflo/images/artisanal-ice-cream/interior-design-artisanal-ice-cream-6.jpg", alt: "Artisanal Ice Cream Entrance View" },
    ],
    philosophyTitle: "HANDCRAFTED CHARM",
    philosophyQuote:
      "This project celebrates the art of traditional craftsmanship in a modern context. Every surface, from the handmade tiles to the imported Italian fixtures, tells a story of dedication to quality and attention to detail that creates an unforgettable customer experience.",
    philosophyAttribution: "Sarah DeFlo, Creative Director",
    previousSlug: "venice-beach-house",
    previousLabel: "Venice Beach House",
    nextSlug: "chateau-marmont",
    nextLabel: "Chateau Marmont",
  },
};

/** Stable list of local project slugs for static params generation. */
export const projectSlugs = Object.keys(projectsBySlug);

/** Optional backend API base URL for live project fetches. */
const backendApiBase = process.env.BACKEND_API_BASE_URL?.replace(/\/$/, "");

/** Converts backend payloads into the canonical project record format. */
function asProjectRecord(payload: BackendProjectPayload): ProjectRecord {
  return {
    slug: payload.slug,
    title: payload.title,
    subtitle: payload.subtitle,
    hero: payload.hero,
    overviewTitle: payload.overviewTitle,
    overviewParagraphs: payload.overviewParagraphs,
    details: payload.details,
    gallery: payload.gallery.map((image) => ({ src: image.src, alt: image.alt })),
    philosophyTitle: payload.philosophyTitle,
    philosophyQuote: payload.philosophyQuote,
    philosophyAttribution: payload.philosophyAttribution,
    previousSlug: payload.previousSlug,
    previousLabel: payload.previousLabel,
    nextSlug: payload.nextSlug,
    nextLabel: payload.nextLabel,
  };
}

/**
 * Returns a project by slug from backend API when configured,
 * otherwise falls back to the local static project catalog.
 */
export async function getProjectRecord(slug: string): Promise<ProjectRecord | undefined> {
  if (backendApiBase) {
    try {
      const response = await fetch(`${backendApiBase}/api/projects/${slug}/`, {
        next: { revalidate: 60 },
      });
      if (response.ok) {
        const payload = (await response.json()) as BackendProjectPayload;
        return asProjectRecord(payload);
      }
    } catch {
      // Fall back to static data when backend API is unavailable.
    }
  }

  return projectsBySlug[slug];
}

/**
 * Returns available project slugs from backend API when configured,
 * otherwise falls back to the local static slug list.
 */
export async function getProjectSlugs(): Promise<string[]> {
  if (backendApiBase) {
    try {
      const response = await fetch(`${backendApiBase}/api/projects/`, {
        next: { revalidate: 60 },
      });
      if (response.ok) {
        const payload = (await response.json()) as { projects: Array<{ slug: string }> };
        const slugs = payload.projects.map((project) => project.slug).filter(Boolean);
        if (slugs.length > 0) {
          return slugs;
        }
      }
    } catch {
      // Fall back to static data when backend API is unavailable.
    }
  }

  return projectSlugs;
}
