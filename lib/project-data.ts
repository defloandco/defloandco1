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

/** Summary shape returned by the projects list. */
export type ProjectListItem = {
  slug: string;
  title: string;
  subtitle: string;
  hero: ProjectImage;
};

/** Static project data — scraped from live site 2026-03-07. */
const projects: ProjectRecord[] = [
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
    previousSlug: "venice-beach-house",
    previousLabel: "Venice Beach House",
    nextSlug: "toy-factory-loft",
    nextLabel: "Toy Factory Loft",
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
    previousSlug: "chateau-marmont",
    previousLabel: "Chateau Marmont",
    nextSlug: "sunset-park",
    nextLabel: "Sunset Park Residence",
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
    previousSlug: "toy-factory-loft",
    previousLabel: "Toy Factory Loft",
    nextSlug: "craftsman-bungalow",
    nextLabel: "Craftsman Bungalow",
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
    previousSlug: "sunset-park",
    previousLabel: "Sunset Park Residence",
    nextSlug: "venice-beach-house",
    nextLabel: "Venice Beach House",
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
    previousSlug: "craftsman-bungalow",
    previousLabel: "Craftsman Bungalow",
    nextSlug: "chateau-marmont",
    nextLabel: "Chateau Marmont",
  },
];

export function getProjectRecord(slug: string): ProjectRecord | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectList(): ProjectListItem[] {
  return projects.map(({ slug, title, subtitle, hero }) => ({
    slug,
    title,
    subtitle,
    hero,
  }));
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
