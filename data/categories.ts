export interface Category {
  id: string;
  slug: string;
  name: string;
  nepali: string;
  description: string;
  longDescription: string;
  image: string;
  icon: string;
  keywords: string[];
}

export const categories: Category[] = [
  {
    id: "sanitaryware",
    slug: "sanitaryware",
    name: "Sanitaryware",
    nepali: "सेनिटरीवेयर",
    description: "Toilets, basins, sinks & more",
    longDescription:
      "Quality sanitaryware products including toilets, wash basins, sinks and other sanitary products for modern bathrooms.",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=85",
    icon: "shield",
    keywords: ["sanitary", "toilet", "basin", "sink", "sanitaryware"],
  },
  {
    id: "bathroom-fittings",
    slug: "bathroom-fittings",
    name: "Bathroom Fittings",
    nepali: "बाथरुम फिटिङ",
    description: "Faucets, showers & accessories",
    longDescription:
      "Bathroom fittings including faucets, showers, mixers, bathroom accessories and fittings for everyday use.",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=85",
    icon: "layers",
    keywords: ["bathroom", "faucet", "shower", "fittings", "mixer"],
  },
  {
    id: "tiles",
    slug: "tiles",
    name: "Tiles",
    nepali: "टायल्स",
    description: "Floor, wall & kitchen solutions",
    longDescription:
      "Floor tiles, wall tiles, kitchen tiles and decorative tile solutions for homes and commercial spaces.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85",
    icon: "layers",
    keywords: ["tiles", "floor", "wall", "kitchen", "ceramic"],
  },
  {
    id: "water-pumps",
    slug: "water-pumps",
    name: "Water Pumps",
    nepali: "वाटर पम्प",
    description: "Pumps & water movement solutions",
    longDescription:
      "Water pumps and related pumping solutions for residential, agricultural and commercial water movement requirements.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=85",
    icon: "pipe",
    keywords: ["pump", "water pump", "motor", "submersible"],
  },
  {
    id: "machinery",
    slug: "machinery",
    name: "Machinery",
    nepali: "मेसिनरी",
    description: "Construction-ready equipment",
    longDescription:
      "Construction and machinery-related equipment for professional building and construction projects.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85",
    icon: "building",
    keywords: ["machinery", "equipment", "construction", "tools"],
  },
  {
    id: "urban-biogas",
    slug: "urban-biogas",
    name: "Urban Bio Gas Plant",
    nepali: "अर्बन बायोग्यास प्लान्ट",
    description: "Biogas-related solutions",
    longDescription:
      "Urban biogas plant solutions for homes and institutions — sustainable energy through organic waste conversion.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=85",
    icon: "building",
    keywords: ["biogas", "urban", "gas", "plant", "sustainable"],
  },
  {
    id: "faucets",
    slug: "faucets",
    name: "Faucets",
    nepali: "धाराहरू",
    description: "Bathroom faucets, taps & mixers",
    longDescription:
      "Explore bathroom faucets, taps and mixer sets in a range of styles and finishes for everyday use.",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=85",
    icon: "layers",
    keywords: ["faucet", "faucets", "tap", "mixer"],
  },
  {
    id: "showers",
    slug: "showers",
    name: "Showers",
    nepali: "शावर",
    description: "Shower systems & fittings",
    longDescription:
      "Explore shower systems, including rain showers, hand showers and complete bathroom shower sets.",
    image: "/images/shower.png",
    icon: "layers",
    keywords: ["shower", "showers", "rain shower", "bathroom"],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
