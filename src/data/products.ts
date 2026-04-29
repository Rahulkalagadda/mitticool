import blackSpade from "@/assets/p-black-spade.jpg";
import dancingDoll from "@/assets/p-dancing-doll.jpg";
import lantern from "@/assets/p-lantern.jpg";
import rockingHorse from "@/assets/p-rocking-horse.jpg";
import peacock from "@/assets/p-peacock.jpg";
import handi from "@/assets/p-handi.jpg";
import biryani from "@/assets/p-biryani.jpg";
import kadai from "@/assets/p-kadai.jpg";
import frypan from "@/assets/p-frypan.jpg";
import bottle from "@/assets/p-bottle.jpg";
import glasses from "@/assets/p-glasses.jpg";
import bowls from "@/assets/p-bowls.jpg";

export type Category = 
  | "Earthen Cookware" 
  | "Tableware / Crockery" 
  | "Earthen Water Pots" 
  | "Earthen Water Bottles" 
  | "Clay Water Filters" 
  | "Clay Refrigerator" 
  | "Incense Sticks" 
  | "Combo Offers" 
  | "Specials";

export interface Product {
  slug: string;
  name: string;
  category: Category;
  capacities: string[];
  tag: string;
  image: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export const products: Product[] = [
  // Earthen Water Pots
  {
    slug: "black-spade",
    name: "Black Spade",
    category: "Earthen Water Pots",
    capacities: ["6.5L", "11L", "13L"],
    tag: "Natural Cooling",
    image: blackSpade,
    description: "A modern take on the traditional matki, finished in a smoke-fired matte black. The Black Spade cools water naturally and makes a statement on any countertop.",
    features: ["Hand-thrown from natural river clay", "Smoke-fired matte black finish", "Keeps water 8–10°C below room temperature", "Chemical-free and 100% biodegradable"],
    featured: true,
  },
  {
    slug: "dancing-doll",
    name: "Dancing Doll",
    category: "Earthen Water Pots",
    capacities: ["8L"],
    tag: "Artisan Crafted",
    image: dancingDoll,
    description: "Inspired by folk terracotta figurines of Gujarat, the Dancing Doll pot is as much sculpture as it is everyday vessel.",
    features: ["Hand-carved relief detailing", "Traditional Gujarati motifs", "Naturally cools water", "Unique — no two are identical"],
    featured: true,
  },
  {
    slug: "lantern-design",
    name: "Lantern Design",
    category: "Earthen Water Pots",
    capacities: ["10L"],
    tag: "Keeps Water Cool",
    image: lantern,
    description: "Geometric cutouts give this pot its lantern-like silhouette while letting the clay breathe and keep water cool.",
    features: ["Breathable clay construction", "Geometric relief carving", "Ideal centerpiece pot", "Food-safe natural clay"],
    featured: true,
  },
  {
    slug: "rocking-horse",
    name: "Rocking Horse",
    category: "Earthen Water Pots",
    capacities: ["9L"],
    tag: "Heritage Design",
    image: rockingHorse,
    description: "A nostalgic form resting on a hand-moulded rocking horse base. A collector's piece that still works beautifully.",
    features: ["Sculptural rocking horse base", "Two-tone natural finish", "Hand-moulded in small batches", "Keeps water cool for hours"],
  },
  {
    slug: "royal-peacock",
    name: "Royal Peacock",
    category: "Earthen Water Pots",
    capacities: ["12L", "16L"],
    tag: "Royal Collection",
    image: peacock,
    description: "Deep relief peacock motifs curl around a generous body — a ceremonial piece rooted in Mughal-era pottery.",
    features: ["Deep-carved peacock relief", "Large family-size capacity", "Ornate lid included", "Natural terracotta finish"],
    featured: true,
  },
  
  // Earthen Cookware
  {
    slug: "handi",
    name: "Clay Handi",
    category: "Earthen Cookware",
    capacities: ["1.5L", "2.5L"],
    tag: "Slow Cooking",
    image: handi,
    description: "The original slow cooker. Our clay handi enhances flavour, retains nutrients, and adds an earthy note to every dish.",
    features: ["Unglazed food-safe clay", "Retains flavour and nutrients", "Safe on gas and open flame", "Perfect for curries and dals"],
    featured: true,
  },
  {
    slug: "biryani-pot",
    name: "Biryani Pot",
    category: "Earthen Cookware",
    capacities: ["3L", "5L"],
    tag: "Dum Cooking",
    image: biryani,
    description: "Wide-bellied and sealed tight, this pot is built for the slow dum cooking that makes biryani unforgettable.",
    features: ["Wide body for even layering", "Tight-fitting clay lid", "Enhances aroma and flavour", "Hand-thrown craftsmanship"],
    featured: true,
  },
  {
    slug: "kadai",
    name: "Clay Kadai",
    category: "Earthen Cookware",
    capacities: ["1L", "2L"],
    tag: "Everyday Cooking",
    image: kadai,
    description: "A sleek matte-finish kadai for sabzis, stir-fries, and quick sautés — the clay adds depth you can taste.",
    features: ["Matte smoke-fired finish", "Ergonomic side handle", "Low-oil cooking", "Gas-safe with diffuser"],
  },
  {
    slug: "fry-pan",
    name: "Clay Fry Pan",
    category: "Earthen Cookware",
    capacities: ["1.2L"],
    tag: "Healthy Cooking",
    image: frypan,
    description: "Shallow, wide, and finished with a sturdy wooden handle. Fry and sauté the traditional way.",
    features: ["Natural wooden handle", "Wide shallow base", "Retains heat evenly", "Food-safe unglazed clay"],
  },

  // Earthen Water Bottles
  {
    slug: "clay-water-bottle",
    name: "Clay Water Bottle",
    category: "Earthen Water Bottles",
    capacities: ["400ml", "600ml", "1L", "1.5L"],
    tag: "Carry Cool",
    image: bottle,
    description: "A slim, portable clay bottle with a cork stopper — naturally alkaline water, wherever you go.",
    features: ["Cork stopper for tight seal", "Naturally alkaline water", "Lightweight slim profile", "Hand-finished matte surface", "Portable cooling", "Eco alternative to plastic"],
    featured: true,
  },

  // Tableware / Crockery
  {
    slug: "glass-set",
    name: "Clay Glass Set",
    category: "Tableware / Crockery",
    capacities: ["200ml"],
    tag: "Set of 4",
    image: glasses,
    description: "Tapered clay tumblers for water, lassi, or chai. Sold as a set of four, each one slightly unique.",
    features: ["Set of four tumblers", "Handcrafted — each unique", "Natural terracotta finish", "Keeps beverages cool", "Rustic design"],
  },
  {
    slug: "bowl-set",
    name: "Clay Bowl Set",
    category: "Tableware / Crockery",
    capacities: ["150ml"],
    tag: "Set of 4",
    image: bowls,
    description: "A stacking set of small clay bowls — perfect for chutneys, curd, or evening chai service.",
    features: ["Stackable design", "Set of four bowls", "Versatile serving size", "Hand-thrown clay", "Heat retention"],
  },
  {
    slug: "cherry-cup-set",
    name: "Cherry Cup Set",
    category: "Tableware / Crockery",
    capacities: ["100ml"],
    tag: "Set of 6",
    image: bowls, // Reusing mock image
    description: "Beautifully rounded clay cups perfect for your morning chai or coffee.",
    features: ["Natural aesthetics", "Keeps beverage warm", "Set of six cups", "Comfortable grip"],
    featured: true,
  },

  // Clay Refrigerator (USP)
  {
    slug: "clay-refrigerator",
    name: "MittiCool Refrigerator",
    category: "Clay Refrigerator",
    capacities: ["50L"],
    tag: "No Electricity",
    image: blackSpade, // Reusing mock image
    description: "The revolutionary MittiCool Refrigerator. Uses natural evaporation to keep your fruits, vegetables, and milk fresh for days without a single watt of electricity.",
    features: ["No electricity required", "Keeps food fresh ~2–3 days", "Uses evaporation cooling", "Eco-friendly and sustainable", "Preserves natural taste"],
    featured: true,
  },

  // Clay Water Filters
  {
    slug: "clay-water-filter",
    name: "Gravity Clay Water Filter",
    category: "Clay Water Filters",
    capacities: ["15L", "20L"],
    tag: "Natural Purity",
    image: lantern, // Reusing mock image
    description: "A gravity-based water filtration system made entirely from clay. Naturally purifies and cools water.",
    features: ["No electricity", "Natural purification", "Gravity-based filtration", "Adds beneficial minerals"],
  },

  // Incense Sticks
  {
    slug: "natural-camphor-incense",
    name: "Camphor Incense Sticks",
    category: "Incense Sticks",
    capacities: ["Pack of 50"],
    tag: "Aromatic",
    image: handi, // Reusing mock image
    description: "Hand-rolled natural camphor incense sticks for a purifying and calming atmosphere.",
    features: ["100% natural ingredients", "No synthetic fragrances", "Slow burning", "Purifies the air"],
  },

  // Combo Offers
  {
    slug: "kitchen-starter-combo",
    name: "Kitchen Starter Combo",
    category: "Combo Offers",
    capacities: ["Mixed"],
    tag: "Best Value",
    image: kadai, // Reusing mock image
    description: "Everything you need to start cooking the natural way: Bottle + Tawa + Cup sets.",
    features: ["Comprehensive starter kit", "Great value", "Perfect for gifting", "Includes our best sellers"],
  },

  // Specials
  {
    slug: "cow-dung-log-machine",
    name: "Cow Dung Log Machine",
    category: "Specials",
    capacities: ["Industrial"],
    tag: "Eco Innovation",
    image: rockingHorse, // Reusing mock image
    description: "An innovative machine to create eco-friendly logs from cow dung, perfect for cremation or fuel.",
    features: ["Sustainable fuel alternative", "Easy to operate", "High durability", "Promotes circular economy"],
  }
];

export const categories: { name: Category; blurb: string; image: string }[] = [
  {
    name: "Earthen Cookware",
    blurb: "Handi, kadai, and biryani pots that deepen every flavour.",
    image: handi,
  },
  {
    name: "Tableware / Crockery",
    blurb: "Rustic design and natural aesthetics for your dining table.",
    image: bowls,
  },
  {
    name: "Earthen Water Pots",
    blurb: "Naturally cooled water, the way it's been done for centuries.",
    image: blackSpade,
  },
  {
    name: "Earthen Water Bottles",
    blurb: "Portable cooling. An eco-friendly alternative to plastic.",
    image: bottle,
  },
  {
    name: "Clay Water Filters",
    blurb: "No electricity natural purification systems.",
    image: lantern,
  },
  {
    name: "Clay Refrigerator",
    blurb: "Zero electricity required. Keeps food fresh for days.",
    image: blackSpade,
  },
  {
    name: "Incense Sticks",
    blurb: "Natural fragrances for a calming atmosphere.",
    image: handi,
  },
  {
    name: "Combo Offers",
    blurb: "Kitchen bundles and starter kits at great value.",
    image: kadai,
  },
  {
    name: "Specials",
    blurb: "Innovative eco-friendly products and herbal items.",
    image: rockingHorse,
  }
];

export const allCapacities = [
  "100ml", "150ml", "200ml", "300ml", "400ml", "600ml", "800ml", "1L", "1.2L", "1.5L", "2L", "2.5L",
  "3L", "5L", "6.5L", "8L", "9L", "10L", "11L", "12L", "13L", "15L", "16L", "20L", "50L", "Pack of 50", "Mixed", "Industrial"
];
