export const site = {
  name: "Modern Architects",
  city: "Bareilly",
  address: "In front of Indian Oil Petrol Pump, Pilibhit Road, Peer Bahora, Sun City Vistaar, Bareilly, Uttar Pradesh 243122, India",
  mapsUrl: "https://share.google/RDpa6k4MzaZIEl1qR",
  mapsEmbed:
    "https://www.google.com/maps?q=Modern+Architects+Pilibhit+Road+Peer+Bahora+Sun+City+Vistaar+Bareilly&output=embed",
  rating: { value: "4.7", count: 46 },
  coordinates: "28°22' N, 79°25' E",
  whatsapp: "918299530952",
  whatsappMessage: "Hi Modern Architects, I'd like to discuss a project.",
};

const mixkit = (slug: string) => `https://mixkit.co/free-stock-video/${slug}/`;

export type MediaItem = {
  id: string;
  kind: "video" | "image";
  src: string;
  srcMobile?: string;
  poster: string;
  title: string;
  category: "Exteriors" | "Interiors" | "Sites";
  alt: string;
  note: string;
  credit: string;
  creditUrl: string;
};

export const media: Record<string, MediaItem> = {
  hero: {
    id: "hero",
    kind: "video",
    src: "/media/hero.mp4",
    poster: "/media/hero.jpg",
    title: "A modern house, seen from the air",
    category: "Exteriors",
    alt: "Drone view pulling back from a modern timber and concrete house beside the sea",
    note: "A contemporary house and its setting: massing, material and landscape working together.",
    credit: "Mixkit, Mixkit Free Licence",
    creditUrl: mixkit("modern-house-on-the-beach-27543"),
  },
  model: {
    id: "model",
    kind: "video",
    src: "/media/model.mp4",
    poster: "/media/model.jpg",
    title: "Working through a building model",
    category: "Sites",
    alt: "An architect sketching beside a small building model on a desk",
    note: "Plans and models let you test a building before it is built.",
    credit: "Mixkit, Mixkit Free Licence",
    creditUrl: mixkit("architect-working-on-a-model-21226"),
  },
  blueprint: {
    id: "blueprint",
    kind: "video",
    src: "/media/blueprint.mp4",
    poster: "/media/blueprint.jpg",
    title: "Reading the plan at the window",
    category: "Sites",
    alt: "Two silhouetted people reviewing a plan in front of a tall window",
    note: "A plan reviewed in the space it describes.",
    credit: "Mixkit, Mixkit Free Licence",
    creditUrl: mixkit("architects-checking-a-blueprint-on-a-building-21230"),
  },
  drawing: {
    id: "drawing",
    kind: "video",
    src: "/media/drawing.mp4",
    poster: "/media/drawing.jpg",
    title: "Drawing the plan",
    category: "Sites",
    alt: "Hands drawing a floor plan with a pencil at a design desk",
    note: "Every project starts as lines on paper.",
    credit: "Mixkit, Mixkit Free Licence",
    creditUrl: mixkit("two-creative-women-drawing-plan-on-desk-in-modern-studio-15799"),
  },
  steel: {
    id: "steel",
    kind: "video",
    src: "/media/steel.mp4",
    srcMobile: "/media/steel-mobile.mp4",
    poster: "/media/steel.jpg",
    title: "A structure takes shape",
    category: "Sites",
    alt: "A steel-framed building under construction with cranes working around it",
    note: "Structure rising on site, the stage where drawings become a building.",
    credit: "Mixkit, Mixkit Free Licence",
    creditUrl: mixkit("building-frames-in-a-construction-site-25480"),
  },
  crane: {
    id: "crane",
    kind: "video",
    src: "/media/crane.mp4",
    poster: "/media/crane.jpg",
    title: "Cranes at work",
    category: "Sites",
    alt: "Time-lapse of tower cranes working above a building under construction",
    note: "Construction in motion.",
    credit: "Mixkit, Mixkit Free Licence",
    creditUrl: mixkit("construction-site-and-cranes-working-time-lapse-31450"),
  },
  interior: {
    id: "interior",
    kind: "video",
    src: "/media/interior.mp4",
    poster: "/media/interior.jpg",
    title: "Glass, timber and light",
    category: "Interiors",
    alt: "A bright room with glass walls and timber furniture",
    note: "Material, light and furniture judged together.",
    credit: "Mixkit, Mixkit Free Licence",
    creditUrl: mixkit("modern-living-room-with-wooden-furniture-3090"),
  },
  aerial: {
    id: "aerial",
    kind: "video",
    src: "/media/aerial.mp4",
    poster: "/media/aerial.jpg",
    title: "Homes at the edge of town",
    category: "Exteriors",
    alt: "Aerial view of detached modern houses along a quiet street",
    note: "How homes sit on their plots and on the street.",
    credit: "Mixkit, Mixkit Free Licence",
    creditUrl: mixkit("modern-houses-at-the-edge-of-town-24945"),
  },
  home: {
    id: "home",
    kind: "image",
    src: "/images/indian-home.jpg",
    poster: "/images/indian-home.jpg",
    title: "A contemporary home in India",
    category: "Exteriors",
    alt: "Contemporary house in Eraviputhenthurai with a dark feature wall and timber windows",
    note: "Facade, shade and proportion on a contemporary Indian home.",
    credit: "Timothy A. Gonsalves, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Modern_House_Eraviputhenthurai_Mar24_A7C_10223.jpg",
  },
  street: {
    id: "street",
    kind: "image",
    src: "/images/house-and-street.jpg",
    poster: "/images/house-and-street.jpg",
    title: "A house that meets the street",
    category: "Exteriors",
    alt: "Contemporary house with a pale facade and a timber garage door",
    note: "Privacy, entry and materials on the street side of a house.",
    credit: "Sardaka, CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kingsford_contemporary_house_005.jpg",
  },
  kitchen: {
    id: "kitchen",
    kind: "image",
    src: "/images/kitchen-and-materials.jpg",
    poster: "/images/kitchen-and-materials.jpg",
    title: "Timber, stone and light",
    category: "Interiors",
    alt: "Modern kitchen with timber slat wall, stone worktop and under-cabinet lighting",
    note: "Joinery, worktop and lighting resolved as one design.",
    credit: "Shixart1985, CC BY 2.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Modern_luxury_living_room_with_kitchen_interior.jpg",
  },
  attic: {
    id: "attic",
    kind: "image",
    src: "/images/quiet-volume.jpg",
    poster: "/images/quiet-volume.jpg",
    title: "A quiet volume",
    category: "Interiors",
    alt: "A white room with a brick chimney and a single arched window",
    note: "A single window shaping a whole room.",
    credit: "Dietmar Rabich, CC BY-SA 4.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Alte_Brennerei_L%C3%B6hning_--_2015_--_8602-6.jpg",
  },
  modernHome: {
    id: "modern-home",
    kind: "image",
    src: "/images/modern-home-dusk.jpg",
    poster: "/images/modern-home-dusk.jpg",
    title: "House beneath the trees",
    category: "Exteriors",
    alt: "A contemporary timber and glass home at dusk beneath mature trees",
    note: "Light, landscape and a layered facade in a residential architecture reference.",
    credit: "Unsplash community, Unsplash License",
    creditUrl: "https://unsplash.com/license",
  },
  livingRoom: {
    id: "living-room",
    kind: "image",
    src: "/images/sunlit-living-room.jpg",
    poster: "/images/sunlit-living-room.jpg",
    title: "A room shaped by daylight",
    category: "Interiors",
    alt: "Sunlit contemporary living room with large windows, plants and warm timber furniture",
    note: "A reference for light, texture and proportion in residential interiors.",
    credit: "Unsplash community, Unsplash License",
    creditUrl: "https://unsplash.com/license",
  },
  openPlan: {
    id: "open-plan",
    kind: "image",
    src: "/images/open-plan-living.jpg",
    poster: "/images/open-plan-living.jpg",
    title: "The open-plan living room",
    category: "Interiors",
    alt: "Open-plan living room with a timber feature wall and a bright kitchen beyond",
    note: "A reference for how living, dining and kitchen spaces can connect.",
    credit: "Unsplash community, Unsplash License",
    creditUrl: "https://unsplash.com/license",
  },
  livingStair: {
    id: "living-stair",
    kind: "image",
    src: "/images/living-room-stair.jpg",
    poster: "/images/living-room-stair.jpg",
    title: "Living space and stair",
    category: "Interiors",
    alt: "Bright living room with a timber stair and a dog resting on the rug",
    note: "A reference for circulation and everyday life in a family room.",
    credit: "Unsplash community, Unsplash License",
    creditUrl: "https://unsplash.com/license",
  },
};

export const library: MediaItem[] = [
  media.hero,
  media.home,
  media.modernHome,
  media.livingRoom,
  media.openPlan,
  media.interior,
  media.street,
  media.kitchen,
  media.steel,
  media.aerial,
  media.attic,
  media.crane,
  media.livingStair,
];

export type Service = {
  id: string;
  slug: string;
  typeKey: string;
  name: string;
  line: string;
  intro: string;
  covers: string[];
  residential: string;
  commercial: string;
  expect: string[];
  media: MediaItem;
};

export const services: Service[] = [
  {
    id: "architecture",
    slug: "architectural-design",
    typeKey: "architecture",
    name: "Architecture",
    line: "A plan that starts with your plot.",
    intro:
      "A building begins with its site: the size, the direction it faces, how people arrive and what the neighbours already give or take. We turn that, and your brief, into a plan you can walk through before anything is built.",
    covers: ["Site and requirement study", "Concept layouts and elevations", "Detailed drawings the build can follow"],
    residential: "Houses, villas and extensions designed around the way a family lives.",
    commercial: "Shops, offices and showrooms planned around how people and work move through them.",
    expect: [
      "Layouts you can react to before decisions are final",
      "Drawings clear enough to build from",
      "A direct conversation about scope, cost and timeline",
    ],
    media: media.home,
  },
  {
    id: "interiors",
    slug: "interior-design",
    typeKey: "interiors",
    name: "Interiors",
    line: "Rooms designed for the way you live.",
    intro:
      "The inside of a building is where it is used every day. We plan layouts, light, finishes and fittings together, so furniture, storage and surfaces feel decided rather than added.",
    covers: ["Space planning and furniture layouts", "Lighting, colour and finishes", "Joinery, storage and fittings"],
    residential: "Living rooms, kitchens, bedrooms and everything that makes a home comfortable.",
    commercial: "Workspaces, showrooms and customer-facing interiors that suit a business and its brand.",
    expect: [
      "Layouts tested against how you actually use each room",
      "Finishes and lighting chosen together",
      "Details settled before work reaches the site",
    ],
    media: media.interior,
  },
  {
    id: "construction",
    slug: "construction",
    typeKey: "construction",
    name: "Construction",
    line: "Where the drawing meets the ground.",
    intro:
      "A good drawing still has to be built well. We discuss how work is sequenced, supervised and checked against the drawings, so what you approved is what is built.",
    covers: ["Sequencing and site planning", "Supervision against the drawings", "Coordination of trades and materials"],
    residential: "New homes, renovations and extensions, built from agreed drawings.",
    commercial: "Fit-outs and buildings for businesses, planned around how and when they need to open.",
    expect: [
      "An agreed scope before work begins",
      "Site decisions made with the design in mind",
      "Clear conversation about progress, cost and timeline",
    ],
    media: media.steel,
  },
  {
    id: "materials",
    slug: "building-materials",
    typeKey: "materials",
    name: "Materials",
    line: "The right material, chosen early.",
    intro:
      "Materials set how a building looks, lasts and feels. Choosing them early, with the design, avoids compromises on site and keeps cost and quality in the same conversation.",
    covers: ["Guidance on building materials and finishes", "Matching materials to budget and local climate", "Discussion of sourcing and availability"],
    residential: "Finishes, surfaces and fittings for homes, from structure to the last detail.",
    commercial: "Durable, maintainable materials for spaces that see heavy use.",
    expect: [
      "Options explained in plain language",
      "Choices that fit the design and the budget",
      "Availability discussed before you commit",
    ],
    media: media.kitchen,
  },
];

export const process = [
  {
    n: "01",
    name: "Brief",
    line: "Start with the plot and the people.",
    text: "Tell us where the site is, who will use the space and what matters most. A few honest answers beat a long document.",
    output: "A shared understanding of the project",
  },
  {
    n: "02",
    name: "Plan",
    line: "See it before it exists.",
    text: "Layouts and elevations take shape. You react, we refine, until the plan feels right for how you will live or work.",
    output: "Layouts you have approved",
  },
  {
    n: "03",
    name: "Detail",
    line: "Decide the small things early.",
    text: "Materials, finishes, lighting and joinery are settled on paper, so the site holds fewer surprises.",
    output: "Drawings and specifications",
  },
  {
    n: "04",
    name: "Build",
    line: "Drawings meet gravity.",
    text: "Work begins on site against the drawings, with the studio close to the decisions that come up along the way.",
    output: "Progress against the plan",
  },
  {
    n: "05",
    name: "Handover",
    line: "Walk in and live in it.",
    text: "Final checks, finishing touches and a walkthrough before the space is yours.",
    output: "A finished space",
  },
];

export const faqs = [
  {
    q: "What should I bring to the first conversation?",
    a: "Anything you have: the plot location and size, existing drawings, photographs of places you like, and a rough idea of budget and timeline. None of it has to be final.",
  },
  {
    q: "Can I start with only one service?",
    a: "Yes. Tell us whether you are looking at architecture, interiors, construction or materials, and we can talk through the scope that suits your project.",
  },
  {
    q: "How do I reach the studio?",
    a: "Send a brief with the form on this page, or use the Google listing for the studio. Phone and email details will be added here once confirmed.",
  },
  {
    q: "Are the images on this site your completed projects?",
    a: "No. Photographs and film on this site are independently licensed references that show the kind of spaces and work we discuss. Studio project photography will replace them as it is supplied.",
  },
];
