export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  category: string;
  brand?: string;
  description: string;
  longDescription?: string;
  image: string;
  tag: string;
  featured?: boolean;
  keywords: string[];
}

export const products: Product[] = [
  {
    id: "wall-mounted-basin",
    slug: "wall-mounted-basin",
    name: "Wall-Mounted Basin",
    categoryId: "sanitaryware",
    category: "Sanitaryware",
    brand: "Selected ranges",
    description: "A clean, practical basin option for modern homes.",
    longDescription:
      "Wall-mounted wash basins designed for modern bathrooms. Available in multiple sizes and designs suitable for residential and commercial use. Contact us for available options, dimensions and pricing.",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=85",
    tag: "Get price",
    featured: true,
    keywords: ["basin", "wash basin", "wall mounted", "bathroom", "sanitary"],
  },
  {
    id: "water-pump-range",
    slug: "water-pump-range",
    name: "Water Pump Range",
    categoryId: "water-pumps",
    category: "Water Pumps",
    brand: "Tata Water Pumps",
    description: "Talk to us about your water movement requirement.",
    longDescription:
      "Water pumps from Tata Water Pumps — suitable for domestic, agricultural and commercial water pumping needs. Multiple capacities and configurations available. Enquire about your specific requirement.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=85",
    tag: "Check availability",
    featured: true,
    keywords: ["pump", "water pump", "tata", "motor", "submersible"],
  },
  {
    id: "bathroom-mixer-set",
    slug: "bathroom-mixer-set",
    name: "Bathroom Mixer Set",
    categoryId: "faucets",
    category: "Faucets",
    brand: "Selected ranges",
    description: "Everyday fittings selected for finish and function.",
    longDescription:
      "Bathroom mixer sets designed for everyday use — combining good finish with practical functionality. Multiple styles and price ranges available. Contact us to explore options.",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=85",
    tag: "Get price",
    featured: true,
    keywords: ["mixer", "faucet", "bathroom", "fittings", "tap"],
  },
  {
    id: "floor-tiles-collection",
    slug: "floor-tiles-collection",
    name: "Floor Tiles Collection",
    categoryId: "tiles",
    category: "Tiles",
    description: "Quality floor tiles for homes and commercial spaces.",
    longDescription:
      "A range of floor tiles suitable for living rooms, kitchens, bathrooms and commercial areas. Available in various sizes, patterns and finishes. Visit our store or enquire for options.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85",
    tag: "Get price",
    featured: true,
    keywords: ["tiles", "floor", "ceramic", "porcelain"],
  },
  {
    id: "toilet-commode",
    slug: "toilet-commode",
    name: "Toilet & Commode",
    categoryId: "sanitaryware",
    category: "Sanitaryware",
    description: "Modern toilet and commode options for homes.",
    longDescription:
      "Toilet and commode options in various designs — one-piece, two-piece, wall-hung and floor-mounted. Visit our store to see available models or enquire for options.",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=85",
    tag: "Get price",
    keywords: ["toilet", "commode", "bathroom", "sanitary"],
  },
  {
    id: "shower-set",
    slug: "shower-set",
    name: "Shower Set",
    categoryId: "showers",
    category: "Showers",
    description: "Shower systems for modern bathrooms.",
    longDescription:
      "Shower sets including rain showers, hand showers and complete shower systems. Multiple brands and price ranges available. Contact us for options.",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=85",
    tag: "Get price",
    keywords: ["shower", "bathroom", "rain shower", "fittings"],
  },
  {
    id: "wall-tiles",
    slug: "wall-tiles",
    name: "Wall Tiles",
    categoryId: "tiles",
    category: "Tiles",
    description: "Decorative and practical wall tile options.",
    longDescription:
      "Wall tiles for bathrooms, kitchens and living spaces. Available in various patterns, sizes and finishes. Visit our store to explore the collection.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85",
    tag: "Get price",
    keywords: ["wall", "tiles", "ceramic", "decorative"],
  },
  {
    id: "construction-machinery",
    slug: "construction-machinery",
    name: "Construction Machinery",
    categoryId: "machinery",
    category: "Machinery",
    description: "Equipment for construction and building projects.",
    longDescription:
      "Construction machinery and equipment for professional building projects. Contact us to discuss specific machinery requirements and availability.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85",
    tag: "Check availability",
    keywords: ["machinery", "construction", "equipment", "building"],
  },
  {
    id: "urban-biogas-plant",
    slug: "urban-biogas-plant",
    name: "Urban Biogas Plant",
    categoryId: "urban-biogas",
    category: "Urban Bio Gas Plant",
    description: "Biogas solutions for homes and institutions.",
    longDescription:
      "Urban biogas plant systems for converting organic waste into usable gas energy. Suitable for homes and institutions. Contact us for details about installation and requirements.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=85",
    tag: "Enquire",
    keywords: ["biogas", "urban", "gas", "plant", "organic"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

const CATEGORY_CHILDREN: Record<string, readonly string[]> = {
  "bathroom-fittings": ["faucets", "showers"],
};

export function getProductsByCategory(categoryId: string): Product[] {
  const categoryIds = [categoryId, ...(CATEGORY_CHILDREN[categoryId] ?? [])];
  return products.filter((p) => categoryIds.includes(p.categoryId));
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.brand && p.brand.toLowerCase().includes(q)) ||
      p.keywords.some((k) => k.includes(q))
  );
}
