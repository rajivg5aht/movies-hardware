export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryId: string;
  image: string;
  publishedAt: string;
  readingMinutes: number;
  introduction: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "tile-size-guide",
    title: "How to Choose the Right Floor & Wall Tile Size for Every Room",
    excerpt:
      "Room dimensions, layout and finish all affect how a tile choice looks and works. Use this practical guide before comparing tile options.",
    category: "Tiles",
    categoryId: "tiles",
    image: "/images/premium.png",
    publishedAt: "2026-11-17",
    readingMinutes: 4,
    introduction:
      "Choosing tiles is easier when you begin with the room rather than a pattern you like. Think about the space, the way it is used and the installation details before deciding on size and finish.",
    sections: [
      {
        id: "start-with-the-room",
        heading: "Start with the room and its dimensions",
        paragraphs: [
          "Measure the floor or wall area and note corners, doorways, drains and fixed fittings. A simple sketch helps you and your installer see where cuts may fall.",
          "Large-format tiles can create a calm, continuous look, while smaller formats can make it easier to work around details. The best choice depends on the room and the installation plan.",
        ],
      },
      {
        id: "choose-a-suitable-finish",
        heading: "Choose a finish for how the room is used",
        paragraphs: [
          "A tile for a dry living area may not be the best fit for a wet bathroom floor. Ask about the intended application and the manufacturer's guidance for slip performance and care.",
          "Compare samples in the actual room lighting. Surface texture, grout colour and natural or artificial light can change how a tile appears across a large area.",
        ],
      },
      {
        id: "confirm-before-ordering",
        heading: "Confirm the layout before ordering",
        paragraphs: [
          "Ask your installer to confirm the layout, joint spacing and allowance for cuts before you order. Keep spare tiles from the same batch where possible for future repairs.",
          "For product dimensions, finishes and current availability, compare the options in our tile range or ask our team for help.",
        ],
        bullets: [
          "Measure the area and allow for cuts.",
          "Check the tile's recommended application.",
          "Confirm quantities and batch availability before installation.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should floor and wall tiles be the same size?",
        answer:
          "Not necessarily. Choose sizes that suit each surface, room scale and installation layout, and confirm compatibility with your installer.",
      },
      {
        question: "How many extra tiles should I order?",
        answer:
          "The allowance depends on the room shape, tile size and layout. Ask your installer to calculate the quantity, including cuts and a small reserve.",
      },
    ],
  },
  {
    slug: "bathroom-fittings-planning",
    title: "How to Plan Bathroom Fittings for a Comfortable Daily Routine",
    excerpt:
      "Plan basins, taps, showers and accessories around the people who use the bathroom and the plumbing points already in place.",
    category: "Bathroom Fittings",
    categoryId: "bathroom-fittings",
    image: "/images/heroimage.png",
    publishedAt: "2026-11-10",
    readingMinutes: 5,
    introduction:
      "A bathroom feels more considered when the fittings work together and suit the room. Planning the layout first helps you compare products without losing sight of clearances, water points and everyday use.",
    sections: [
      {
        id: "map-the-layout",
        heading: "Map the layout before choosing products",
        paragraphs: [
          "Note the door swing, existing water outlets, drainage points and the space available around the basin, toilet and shower. These details help narrow down suitable product styles.",
          "If you are renovating, confirm which plumbing points can remain and which may need to move. Discuss any changes with a qualified installer before purchasing fittings.",
        ],
      },
      {
        id: "coordinate-the-fittings",
        heading: "Coordinate the basin, tap and shower",
        paragraphs: [
          "Check that the tap reach and height work with the basin, and that the shower set suits the enclosure and water outlets. Product dimensions matter just as much as the finish.",
          "Choose a consistent finish if you want a unified look, but prioritise fit, access and ease of cleaning for the people using the room.",
        ],
      },
      {
        id: "check-installation",
        heading: "Check installation details before ordering",
        paragraphs: [
          "Confirm product dimensions, connection type, included parts and care instructions. The exact requirements vary by model, so use the manufacturer's information for final decisions.",
          "Our bathroom fittings range includes faucets, mixers, showers and accessories. Ask about current options and compatibility with your project.",
        ],
        bullets: [
          "Measure available space and water-point locations.",
          "Check compatibility between the basin, tap and fittings.",
          "Confirm installation requirements with your plumber.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I replace bathroom fittings without changing the plumbing?",
        answer:
          "Sometimes, but it depends on the existing connections and the product. Confirm dimensions and connection details with an installer before buying.",
      },
      {
        question: "What should I check when choosing a shower set?",
        answer:
          "Check the available water points, space, mounting arrangement and the manufacturer's installation requirements.",
      },
    ],
  },
  {
    slug: "choosing-a-water-pump",
    title: "Choosing a Water Pump: Questions to Ask Before You Buy",
    excerpt:
      "A pump should match the water source and the job. Gather a few project details before comparing available models and capacities.",
    category: "Water Pumps",
    categoryId: "water-pumps",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1400&q=85",
    publishedAt: "2026-10-28",
    readingMinutes: 4,
    introduction:
      "There is no single pump that fits every home, farm or worksite. Sharing the details of your water source and intended use helps a supplier recommend options worth comparing.",
    sections: [
      {
        id: "describe-the-water-source",
        heading: "Describe the water source and destination",
        paragraphs: [
          "Note whether water comes from a storage tank, well or another source, and where it needs to go. The vertical lift and pipe route are important details for matching a pump to the job.",
          "Record the distance, approximate height and any changes in elevation. If you are unsure, photographs and a simple site sketch can help explain the setup.",
        ],
      },
      {
        id: "estimate-the-demand",
        heading: "Estimate how much water you need",
        paragraphs: [
          "Think about how many outlets may be used at once and how often the pump will run. Domestic, agricultural and commercial uses can have very different requirements.",
          "Do not select a model by horsepower alone. Compare the manufacturer's performance information for the exact operating conditions and ask a qualified installer to review the system.",
        ],
      },
      {
        id: "confirm-the-installation",
        heading: "Confirm the installation and power requirements",
        paragraphs: [
          "Check the available power supply, pipe connections, installation location and protection from weather or debris. Follow the product manual and local electrical requirements.",
          "Bring these details when enquiring about our water pump range so the team can help you check suitable options and availability.",
        ],
        bullets: [
          "Water source and destination.",
          "Approximate vertical lift and pipe route.",
          "Expected usage and available power supply.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I choose a pump based only on the height of the building?",
        answer:
          "No. The water source, pipe route, expected flow, fittings and operating conditions also matter. Check the manufacturer's performance data for the full system.",
      },
      {
        question: "What information should I bring when asking about a pump?",
        answer:
          "Share the water source, destination, approximate height and distance, intended use and available power supply.",
      },
    ],
  },
  {
    slug: "sanitaryware-for-small-bathrooms",
    title: "Choosing Sanitaryware for a Small Bathroom",
    excerpt:
      "Thoughtful measurements and compact product choices can make a small bathroom easier to use without crowding the layout.",
    category: "Sanitaryware",
    categoryId: "sanitaryware",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=85",
    publishedAt: "2026-09-30",
    readingMinutes: 4,
    introduction:
      "A smaller bathroom benefits from careful planning. Measure the room and the plumbing points first, then compare basins and toilets that leave enough space for comfortable movement and maintenance.",
    sections: [
      {
        id: "measure-clearances",
        heading: "Measure clearances and plumbing points",
        paragraphs: [
          "Record the room dimensions, door swing, drain location and water connections. Leave practical access around the toilet and basin rather than choosing products by footprint alone.",
          "Check the product's full projection and installation dimensions. A compact-looking product may still need extra clearance for connections or servicing.",
        ],
      },
      {
        id: "choose-easy-care-products",
        heading: "Choose products that are easy to use and maintain",
        paragraphs: [
          "Compare basin shapes, tap placement and storage needs. For toilets, review the outlet position and installation style with your plumber before selecting a model.",
          "Simple forms can help keep cleaning straightforward, but the best choice is the one that fits the room, users and installation requirements.",
        ],
      },
      {
        id: "verify-before-purchase",
        heading: "Verify dimensions before purchase",
        paragraphs: [
          "Take your measurements and a photo of the existing plumbing when comparing products. Confirm the exact model dimensions and required connections with the supplier and installer.",
          "Explore available basins and toilets in our sanitaryware range, then verify availability and fit before finalising the plan.",
        ],
        bullets: [
          "Room dimensions and door swing.",
          "Drain and water connection positions.",
          "Product projection, mounting style and service access.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are wall-mounted basins a good option for small bathrooms?",
        answer:
          "They can help keep the floor visually open, but suitability depends on the wall structure, plumbing and selected model. Confirm the installation with a professional.",
      },
      {
        question: "What is the most important measurement when choosing a toilet?",
        answer:
          "Check the complete installation dimensions, including the outlet position and clearance to walls and doors. Your plumber can verify fit against the existing connections.",
      },
    ],
  },
  {
    slug: "simple-tile-care-guide",
    title: "Simple Tile-Care Habits for Cleaner Floors",
    excerpt:
      "Build a practical cleaning routine around the tile finish and the care guidance supplied for your specific product.",
    category: "Tiles",
    categoryId: "tiles",
    image:
      "https://images.unsplash.com/photo-1600605154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    publishedAt: "2026-09-12",
    readingMinutes: 3,
    introduction:
      "The right maintenance routine starts with knowing the tile material and finish. Follow the care instructions for your specific product, and test any new cleaner in an inconspicuous area first.",
    sections: [
      {
        id: "clean-regularly",
        heading: "Clean regularly with suitable products",
        paragraphs: [
          "Sweep or vacuum loose grit before mopping so it does not scratch the surface. Use a cleaner recommended for the tile and follow its dilution and rinsing instructions.",
          "Avoid assuming that a product suitable for one tile finish is safe for another. Check the tile manufacturer's guidance, especially for textured or specialty surfaces.",
        ],
      },
      {
        id: "look-after-grout",
        heading: "Give grout and spills attention",
        paragraphs: [
          "Wipe spills promptly and use a soft brush where grout needs extra attention. Avoid harsh tools or chemicals unless the product instructions explicitly allow them.",
          "If a stain persists, identify the tile type and ask the supplier or manufacturer for an appropriate cleaning method rather than experimenting with strong treatments.",
        ],
      },
      {
        id: "follow-the-product-guide",
        heading: "Keep the product information",
        paragraphs: [
          "Keep the tile name, finish and care sheet with your home records. This makes it easier to choose compatible cleaners and source matching tiles for repairs.",
          "When comparing tile options, ask about routine care as well as appearance and intended use.",
        ],
        bullets: [
          "Remove grit before wet cleaning.",
          "Use care products approved for the tile finish.",
          "Test unfamiliar cleaners in a small hidden area.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I use an abrasive cleaner on floor tiles?",
        answer:
          "Check the manufacturer's care instructions first. Abrasive cleaners or tools can affect some finishes and grout.",
      },
      {
        question: "How do I remove a stubborn tile stain?",
        answer:
          "Identify the tile material and finish, then follow the manufacturer's guidance or ask a tile-care professional before using a stronger cleaner.",
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
