export type Project = {
  id: string;
  title: string;
  image: string;
  heroHeader: string;
  heroText: string;
  bodyHeader: string;
  bodyText: string;
  location: string;
  projectType: string;
  built: string;
  size: string;
  footerHeader?: string;
  footerText?: string;
};

export type Service = {
  title: string;
  icon: string;
};

export type CollectionItem = {
  title: string;
  image: string;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  date: string;
  category: string;
  author: string;
  featuredImage: string;
  excerpt: string;
  tableOfContents: { title: string; anchor: string }[];
  content: string;
};

export const projects: Project[] = [
  {
    id: "toy-factory-loft",
    title: "Toy Factory Loft",
    image: "/toy-factory-loft.jpg",
    heroHeader: "TOY FACTORY LOFT",
    heroText: "INDUSTRIAL TRANSFORMATION",
    bodyHeader: "INDUSTRIAL ELEGANCE",
    bodyText:
      "This former toy factory transformed into a sophisticated urban loft represents the perfect marriage of industrial heritage and contemporary luxury. Our design approach celebrated the building's manufacturing history while creating refined living spaces that meet the demands of modern urban life.\n\nExposed brick walls, steel beams, and concrete floors provide an authentic industrial backdrop, while carefully curated furnishings and thoughtful lighting create warmth and sophistication. The result is a space that honors its past while embracing a luxurious future.",
    location: "Downtown Arts District",
    projectType: "Industrial Loft Conversion",
    built: "1946 / Converted 2024",
    size: "3,200 sq ft",
    footerHeader: "INDUSTRIAL HERITAGE",
    footerText:
      '"This project challenged us to honor the building\'s industrial past whilte creating a space that feels luxurious and livable.  We preserved the authentic elements that tell the story of its history while introducing contemporary comfort and sophisticated design that elevates the everyday experience.\n\n- Jeff Deflo, Design Partner"',
  },
  {
    id: "chateau-marmont",
    title: "Chateau Marmont",
    image: "/chateau-marmont.jpg",
    heroHeader: "ICONIC HOLLYWOOD LUXURY",
    heroText: "A LEGENDARY RENOVATION",
    bodyHeader: "HOLLYWOOD LEGEND",
    bodyText:
      "The Chateau Marmont project represents one of our most prestigious undertakings - breathing new life into Hollywood's most iconic boutique hotel while preserving its legendary character and timeless appeal. This renovation required a delicate balance of honoring the property's storied past while introducing contemporary luxury that meets today's discerning standards.\n\nOur approach focused on enhancing the property's inherent glamour while improving functionality and comfort. Every design decision was made with respect for the hotel's architectural heritage and its place in Hollywood history, ensuring that the renovation would complement rather than compete with the building's storied legacy.",
    location: "West Hollywood, CA",
    projectType: "Luxury Hotel Renovation",
    built: "1929 / Renovated 2024",
    size: "Historic Hotel Complex",
  },
  {
    id: "sunset-park",
    title: "Sunset Park Residence",
    image: "/sunset-park.jpg",
    heroHeader: "SUNSET PARK, SANTA MONICA",
    heroText: "MODERN CALIFORNIA ELEGANCE",
    bodyHeader: "CALIFORNIA COASTAL LIVING",
    bodyText:
      "This stunning residence embodies modern California living with a thoughtful blend of contemporary design and timeless elegance. Each space flows seamlessly into the next, creating harmonious living environments that reflect both sophistication and comfort.\n\nThe design emphasizes natural light and indoor-outdoor integration, featuring carefully curated materials and furnishings that create an elevated sense of warmth and sophistication throughout the residence.",
    location: "Sunset Park, Santa Monica",
    projectType: "Residential Design",
    built: "2024",
    size: "3,200 sq ft",
  },
  {
    id: "craftsman-bungalow",
    title: "Craftsman Bungalow",
    image: "/craftsman-bungalow.jpg",
    heroHeader: "OCEAN PARK HISTORIC DISTRICT",
    heroText: "HISTORIC RESTORATION",
    bodyHeader: "PRESERVING HERITAGE",
    bodyText:
      "This meticulously restored 1920s Craftsman bungalow honors its architectural heritage while introducing contemporary amenities and refined design sensibilities. The project preserves original period details including crown molding, hardwood floors, and built-in cabinetry while creating a sophisticated living environment for modern family life.\n\nEvery restoration decision was guided by respect for the home's historic character, combining authentic craftsmanship with contemporary luxury to create a timeless family residence that celebrates both past and present.",
    location: "Ocean Park Historic District",
    projectType: "Historic Restoration",
    built: "1923 / Restored 2024",
    size: "2,800 sq ft",
  },
  {
    id: "venice-beach-house",
    title: "Venice Beach House",
    image: "/venice-beach.jpg",
    heroHeader: "VENICE BEACH, LOS ANGELES",
    heroText: "COASTAL CONTEMPORARY LIVING",
    bodyHeader: "BEACHSIDE ELEGANCE",
    bodyText:
      "This stunning Venice Beach residence captures the essence of Southern California coastal living through its seamless blend of contemporary sophistication and relaxed luxury. Natural light floods through expansive windows, illuminating carefully curated spaces that celebrate both comfort and style.\n\nEvery design decision reflects the laid-back elegance of beachside living while maintaining the refined aesthetics expected of modern luxury homes. The result is a sanctuary that feels both effortlessly chic and thoughtfully designed.",
    location: "Venice Beach, Los Angeles",
    projectType: "Coastal Residence",
    built: "2024",
    size: "2,900 sq ft",
  },
];

export const services: Service[] = [
  { title: "Residential and Commercial Design", icon: "/icons/pages/residential-design.png" },
  { title: "Custom Furniture Design", icon: "/icons/pages/furniture-design.png" },
  { title: "Curb Appeal Enhancements", icon: "/icons/pages/curb-appeal.png" },
  { title: "Art Curation", icon: "/icons/pages/art-curation.png" },
  { title: "Project Management", icon: "/icons/pages/project-management.png" },
  { title: "Historical Restorations", icon: "/icons/pages/historical-restorations.png" },
  { title: "Space Planning and Renovations", icon: "/icons/pages/space-planning.png" },
  { title: "Hardscape Design", icon: "/icons/pages/hardscape-design.png" },
  { title: "Bespoke Environments", icon: "/icons/pages/bespoke-environments.png" },
  { title: "Lighting Design", icon: "/icons/pages/lighting-design.png" },
  { title: "Color Consulting", icon: "/icons/pages/color-consulting.png" },
  { title: "Outdoor Space Coordination", icon: "/icons/pages/outdoor-coordination.png" },
];

export const collection: CollectionItem[] = [
  { title: "Bespoke Wood Floors", image: "/bespoke-wood-floors.jpg" },
  { title: "Handcrafted Plaster Finishes", image: "/handcrafted-plaster.jpg" },
  { title: "Bespoke Vanity", image: "/bespoke-vanity.jpg" },
];

export const blogPosts: BlogPost[] = [
  {
    id: "luxury-on-budget",
    title: "Luxury on a Budget: Affordable Ways to Elevate Your Space",
    slug: "luxury-on-budget",
    date: "January 25, 2025",
    category: "Budget Design & Luxury",
    author: "DeFlo & Co",
    featuredImage: "luxury-on-budget.jpg",
    excerpt:
      "Luxury doesn't have to come with a hefty price tag. With the right design strategies, it's entirely possible to create a home or space that exudes sophistication and charm without emptying your wallet.",
    tableOfContents: [
      { title: "Invest in Statement Pieces", anchor: "statement-pieces" },
      { title: "Incorporate Rich Textures", anchor: "rich-textures" },
      { title: "Enhance with Lighting", anchor: "enhance-lighting" },
      { title: "Play with Mirrors and Reflective Surfaces", anchor: "mirrors-reflective" },
      { title: "Embrace Nature-Inspired Color Palettes", anchor: "nature-palettes" },
      { title: "Repurpose and Reimagine", anchor: "repurpose-reimagine" },
      { title: "Add Finishing Touches", anchor: "finishing-touches" },
    ],
    content: `
<h2 id="statement-pieces">Invest in Statement Pieces</h2>
<p>When working within a budget, less is more—but it needs to count. A single statement piece can anchor a room and create a sense of opulence. Think of a sculptural chair, a bold, oversized art piece, or a stunning light fixture. These elements immediately draw attention, making everything around them feel curated and intentional. The key is to focus on quality over quantity—one dramatic item can outweigh a dozen average ones.</p>

<h2 id="rich-textures">Incorporate Rich Textures</h2>
<p>Texture adds depth and a sense of refinement to a space. Luxurious design is often about layering materials that beg to be touched. You might opt for a soft velvet throw, a chunky knit rug, or even metallic accents in finishes like brass or gold. Don't shy away from contrast—pair smooth surfaces like glass or marble with tactile ones such as linen or wood grain to create balance and intrigue.</p>
<p>If new purchases aren't in your budget, upcycle what you already own. For instance, updating furniture with textured fabric or applying a fresh coat of high-gloss paint can give it new life and an elevated aesthetic.</p>

<h2 id="enhance-lighting">Enhance with Lighting</h2>
<p>Great lighting can completely transform a space, infusing it with elegance and warmth. Even a modest room feels elevated under the right lighting scheme. Swap basic light fixtures for budget-friendly but stylish chandeliers, pendant lights, or sculptural floor lamps. Layer your lighting with a mix of overhead lights, task lights, and ambient options like candles or string lights for a multidimensional glow.</p>
<p>Keep in mind that lighting isn't just about fixtures—it's also about placement and color temperature. Opt for soft, warm tones to create a cozy yet luxurious atmosphere.</p>

<h2 id="mirrors-reflective">Play with Mirrors and Reflective Surfaces</h2>
<p>Mirrors are design magic—both affordable and effective. A well-placed mirror adds depth and enhances natural light, giving even modest rooms a spacious, airy feel. If you're aiming for glamour, consider mirrors with ornate frames or geometric shapes.</p>
<p>Beyond mirrors, think about incorporating reflective surfaces, such as metallic trays, glass tables, or glossy finishes. These elements capture and play with light, lending a polished look to any space.</p>

<h2 id="nature-palettes">Embrace Nature-Inspired Color Palettes</h2>
<p>Nature offers a wealth of inspiration when it comes to creating a luxurious ambiance. Think earthy tones like soft sand, warm terracotta, or rich forest green for a timeless, sophisticated look. To add depth, incorporate colors inspired by natural elements—like the deep blues of the ocean or the golden hues of a sunset.</p>
<p>A fresh coat of paint can work wonders too. Repainting walls or furniture in nature-inspired shades is a cost-effective way to refresh your space and bring in a calming, high-end feel.</p>

<h2 id="repurpose-reimagine">Repurpose and Reimagine</h2>
<p>Luxury isn't just about newness—it's about creativity and intentionality. Think about repurposing items you already have in unexpected ways. For example, vintage suitcases can become chic side tables, or unloved glassware can house succulents or candles. Antique shopping is another great way to be sustainable while finding unique items to repurpose. Thrift stores, flea markets, and antique shops are treasure troves for distinctive, inexpensive pieces that can be transformed with a little DIY effort.</p>

<h2 id="finishing-touches">Add Finishing Touches</h2>
<p>Small details often make the most significant impact. Swap out old cabinet hardware for sleek, modern alternatives in metallic finishes. Layer cozy yet elegant throw pillows on your sofa or bed, and use trays or books to style a coffee table effortlessly. Fresh flowers or greenery, housed in an elegant vase, adds natural beauty and a sense of abundance.</p>
`,
  },
  {
    id: "supporting-community-fires",
    title: "Supporting Our Community After the Eaden and Palisades Fires",
    slug: "supporting-community-fires",
    date: "January 30, 2025",
    category: "Community Support, Fire Recovery",
    author: "DeFlo & Co",
    featuredImage: "community-fires.jpg",
    excerpt:
      "How DeFlo & Co is supporting families affected by the recent fires through design assistance and community fundraising efforts with Sierra Madre Little League.",
    tableOfContents: [
      { title: "The Impact of Tragedy", anchor: "tragedy-impact" },
      { title: "The Power of Spaces", anchor: "power-of-spaces" },
      { title: "Supporting Our Community", anchor: "community-support" },
      { title: "Rebuilding Together", anchor: "rebuilding-together" },
      { title: "How We Can Help", anchor: "how-we-can-help" },
    ],
    content: `
<h2 id="tragedy-impact">The Impact of Tragedy</h2>
<p>Tragedy leaves an indelible mark, often in the places we call home. The recent Eaden and Palisades fires have devastated families, altering lives and landscapes in ways that are difficult to comprehend. Homes, the very spaces where bonds are nurtured and memories are crafted, have been lost to the flames, leaving many to rebuild not only physical structures but also the emotional foundation of their lives.</p>

<h2 id="power-of-spaces">The Power of Spaces</h2>
<p>At Deflo & Co., we deeply believe in the power of spaces to bring comfort, hope, and renewal. While rebuilding after such loss may seem daunting, creating a sanctuary that represents resilience and possibility is a path we are honored to walk with you. From designing new interiors that inspire warmth and belonging to reimagining the aesthetics of salvaged spaces, our team is here to help you craft a fresh start with thoughtfulness and care.</p>

<h2 id="community-support">Supporting Our Community</h2>
<p>To further support our community during these difficult times, we have designed a collection of limited-edition shirts with heartfelt contributions in mind. All proceeds from these shirts will go directly to the Sierra Madre Little League, which has generously pledged to donate funds to families affected by the fires. These shirts are not just items of apparel but symbols of unity, solidarity, and hope for the brighter days ahead.</p>

<h2 id="rebuilding-together">Rebuilding Together</h2>
<p>If you or someone you know is in need of assistance, be it interior design expertise or a helping hand in creating a nurturing space again, please don't hesitate to reach out. Together, we can rebuild not just homes, but the comfort and beauty they represent. Let's stand as a community, woven together by compassion and determination, and support those who need us most.</p>

<h2 id="how-we-can-help">How We Can Help</h2>
<p>Our hearts go out to everyone affected by these devastating fires. Whether you need design assistance for rebuilding, want to support our community fundraising efforts, or simply need someone to talk through your vision for a new beginning, we're here for you. Together, we can create spaces that heal, inspire, and provide hope for the future.</p>
`,
  },
  {
    id: "connecting-fan-art",
    title: "Connecting Fan Art and Interior Design: A Creative Journey",
    slug: "connecting-fan-art",
    date: "January 20, 2025",
    category: "Design & Art",
    author: "DeFlo & Co",
    featuredImage: "fan-art.jpg",
    excerpt:
      "Explore how personal fan art and creative passions can be thoughtfully integrated into high-end interior design to create truly unique living spaces.",
    tableOfContents: [
      { title: "The Art of Creative Expression", anchor: "creative-expression" },
      { title: "Design as Storytelling", anchor: "design-storytelling" },
      { title: "Interior Design Inspiration", anchor: "interior-inspiration" },
      { title: "Bridging Art and Space", anchor: "bridging-art-space" },
      { title: "Limited Edition Collection", anchor: "limited-edition" },
    ],
    content: `
<h2 id="creative-expression">The Art of Creative Expression</h2>
<p>At its core, interior design is an expression of identity, passion, and creativity—the same principles that shape the world of fan art. Recently, We had the joy of designing a collection of Dodgers-inspired fan art that merges our love for the team with iconic characters from pop culture. This series features Mookie Betts as a fierce yet fuzzy Chewbacca, Freddie Freeman embodying the valor of Captain America, Shohei Ohtani transformed into a stoic Samurai warrior, Will Smith as a sharp trooper of the galaxy, Max Muncy raging as the powerful Hulk, and Jason Heyward poised as the regal Black Panther. Each piece is a vibrant tribute to the players we admire and the characters we cherish.</p>

<h2 id="design-storytelling">Design as Storytelling</h2>
<p>But this work is more than just an artistic homage—it's a reflection of how design, whether graphic or spatial, can transform a narrative into a tangible experience. Just as these concepts come alive in fan art through thoughtful color palettes, dynamic compositions, and character interpretation, interior design applies similar approaches to create spaces that tell stories. A room, like a piece of art, can evoke emotion, connect us to our passions, and feel deeply personal.</p>

<h2 id="interior-inspiration">Interior Design Inspiration</h2>
<p>Consider this crossover as inspiration. A room inspired by Dodgers baseball, for example, might incorporate sleek metallics reminiscent of futuristic armor, deep blues and whites evoking the team's iconic colors, or even bold graphic mural designs spotlighting fan art itself. Graphic design plays a vital role in interiors by adding texture, depth, and character to a space—whether through custom wall prints, furniture detailing, or subtle accents that link to larger themes.</p>

<h2 id="bridging-art-space">Bridging Art and Space</h2>
<p>Art and design, no matter the medium, go hand-in-hand in celebrating what we love. By bringing together the bold creativity of fan art with the thoughtful curation of interior design, we have endless opportunities to craft spaces that spark inspiration and joy. Whether it's channeling your favorite sports team or imagining your space as part of a greater story, design is the ultimate bridge between imagination and reality.</p>

<h2 id="limited-edition">Limited Edition Collection</h2>
<p>We're thrilled to bring this vibrant creativity into your home and wardrobe with a special celebration for the 2025 season. Introducing our limited-edition collection of fan art, thoughtfully transformed into exclusive pillows, bags and shirts. These pieces aren't just products—they're works of passion, designed to fill your space or style with the essence of the art itself. This one-of-a-kind collection offers a tangible connection to the stories and inspirations that move us all.</p>
`,
  },
  {
    id: "early-interior-design",
    title:
      "The Power of Early Interior Design: Transforming Renovations into Timeless Homes",
    slug: "early-interior-design",
    date: "January 15, 2025",
    category: "Renovation & Design Process",
    author: "DeFlo & Co",
    featuredImage: "early-interior-design.jpg",
    excerpt:
      "Learn our proven process for turning outdated spaces into timeless, functional homes by incorporating design from the earliest stages of renovation.",
    tableOfContents: [
      { title: "The Renovation Journey", anchor: "renovation-journey" },
      { title: "Creative Challenges & Solutions", anchor: "creative-challenges" },
      { title: "The Designer's Expertise", anchor: "designer-expertise" },
      { title: "Early Space Planning", anchor: "space-planning" },
      { title: "Creating Timeless Results", anchor: "timeless-results" },
    ],
    content: `
<h2 id="renovation-journey">The Renovation Journey</h2>
<p>Embarking on the journey of a home renovation or construction project is a transformative endeavor—an opportunity to shape not just a structure, but a sanctuary that reflects the very essence of its inhabitants. Design-build firms often act as the architects of this broader vision, deftly managing permits, navigating complex city regulations, and ensuring the structural foundation is meticulously crafted.</p>

<h2 id="creative-challenges">Creative Challenges & Solutions</h2>
<p>They excel in the technical precision that transforms blueprints into reality, establishing the canvas upon which a home takes form. Yet, the finer strokes of artistry—the textures, colors, and forms that infuse a space with its soul—are often left uncharted, resting in the hands of the homeowner. Herein lies the delicate challenge: selecting the perfect tile that exudes both character and timelessness, balancing trim details to harmonize with the overall aesthetic, or curating a palette of wall colors, rugs, furniture, and lighting that sings in unison. These choices, though integral to the home's spirit, can quickly evolve into an overwhelming array of decisions, each weighted with uncertainty.</p>

<h2 id="designer-expertise">The Designer's Expertise</h2>
<p>But this creative odyssey need not be undertaken alone, nor should it hinge solely on hours spent scrolling through inspiration boards in search of clarity. This is where the expertise of an interior designer becomes not merely helpful, but indispensable—a bridge between the pragmatic and the poetic, the technical and the transcendent. With an attuned eye and an innate understanding of design's alchemy, an interior designer brings coherence to chaos, sculpting spaces that resonate deeply with those who inhabit them. From selecting the precise hue that bathes a room in warmth and serenity to curating furnishings that weave a narrative unique to your life, they transform disparate elements into a symphony of beauty and function. Every choice is deliberate, every detail considered with care, resulting in a home that feels harmonious, evocative, and profoundly personal.</p>

<h2 id="space-planning">Early Space Planning</h2>
<p>One often-overlooked yet essential aspect of this process is the integration of space planning and furniture selection from the very beginning. To craft a truly cohesive environment, it's vital to consider the flow of your space, the proportions of furniture, and how these elements interact with the architecture before finalizing layouts or room dimensions. This foresight prevents costly missteps and ensures that every corner of your home aligns with your vision. For this reason, we advocate for involving an interior designer at the earliest stages of the project, when the foundational decisions that shape the home are still malleable. Early collaboration allows us to infuse every choice—both large and small—with purpose, ensuring the final design seamlessly reflects your needs, lifestyle, and aspirations.</p>

<h2 id="timeless-results">Creating Timeless Results</h2>
<p>Interior design is far more than decoration; it is a dialogue across time, a fusion of heritage and modernity, and a celebration of life's nuances. It transforms a house into a living canvas, a place where beauty serves functionality and every detail tells a story. A skilled designer brings sophistication and clarity to an often-daunting process, replacing uncertainty with assurance and transforming stress into delight. The result is a space that transcends trends and time, a home imbued with intention and artistry—a sanctuary that is as striking as it is purposeful. By inviting an interior designer into the process early, you create the foundation for a home that is not only beautifully executed but deeply reflective of your unique spirit and vision.</p>
`,
  },
];
