// Mock product data for Teqotic Crafts

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  origin: string;
  material: string;
  dimensions: string;
  finish: string;
  rating: number;
  reviewCount: number;
  imageColor: string; // warm bg color fallback
  imageUrl: string;   // real product photo
  featured: boolean;
}

export const products: Product[] = [
  {
    id: "teak-root-console-table",
    name: "Teak Root Console Table",
    category: "WOODWORK",
    price: 45000,
    description: "Carved from a single piece of naturally fallen teak root, this console table is a testament to nature's artistry and the craftsman's skill. No two pieces are identical — each table carries its own unique grain pattern, knots, and organic form.",
    origin: "Jodhpur, Rajasthan",
    material: "Natural Teak Root (Recycled)",
    dimensions: "120 × 40 × 75 cm",
    finish: "Natural Oil + Protective Wax",
    rating: 5,
    reviewCount: 24,
    imageColor: "#C4A882",
    imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80&fit=crop",
    featured: true,
  },
  {
    id: "hand-woven-silk-throw",
    name: "Hand-Woven Silk Throw",
    category: "TEXTILES",
    price: 12500,
    description: "Pure silk throw with traditional Varanasi block print patterns. Each thread is hand-dyed using natural indigo and minerals, creating a living fabric that deepens in character with age.",
    origin: "Varanasi, Uttar Pradesh",
    material: "100% Pure Silk",
    dimensions: "150 × 200 cm",
    finish: "Natural Dye, Hand-Block Printed",
    rating: 5,
    reviewCount: 18,
    imageColor: "#B8A090",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80&fit=crop",
    featured: true,
  },
  {
    id: "raku-ceramic-vase",
    name: "Raku Fired Ceramic Vase",
    category: "POTTERY",
    price: 8200,
    description: "Japanese-inspired raku technique, Jaipur crafted. Each vase is individually thrown on a wheel, glazed, and fired in a reduction atmosphere that creates unpredictable, irreplaceable surface textures.",
    origin: "Jaipur, Rajasthan",
    material: "High-fire stoneware clay",
    dimensions: "28 cm H × 16 cm W",
    finish: "Raku-fired, Matte Glaze",
    rating: 5,
    reviewCount: 31,
    imageColor: "#C27B5A",
    imageUrl: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80&fit=crop",
    featured: true,
  },
  {
    id: "brass-inlay-serving-tray",
    name: "Brass Inlay Serving Tray",
    category: "DECOR",
    price: 6800,
    description: "Hand-hammered brass serving tray with intricate wire inlay work. A centuries-old Bidriware technique meets modern utility, making this tray both a functional object and a conversation piece.",
    origin: "Bidar, Karnataka",
    material: "Brass, Fine Wire Inlay",
    dimensions: "45 × 30 × 4 cm",
    finish: "Hand-polished with antique patina",
    rating: 4,
    reviewCount: 12,
    imageColor: "#C9A84C",
    imageUrl: "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=800&q=80&fit=crop",
    featured: true,
  },
  {
    id: "rosewood-jewelry-armoire",
    name: "Rosewood Jewelry Armoire",
    category: "WOODWORK",
    price: 38000,
    description: "Multi-drawer jewelry cabinet crafted in solid Indian rosewood. Each drawer is lined with natural silk and features hand-carved peacock motifs on the handles.",
    origin: "Jodhpur, Rajasthan",
    material: "Solid Indian Rosewood",
    dimensions: "60 × 35 × 120 cm",
    finish: "Hand-rubbed Tung Oil",
    rating: 5,
    reviewCount: 9,
    imageColor: "#8B5E3C",
    imageUrl: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80&fit=crop",
    featured: false,
  },
  {
    id: "block-print-linen-cushions",
    name: "Block Print Linen Cushions",
    category: "TEXTILES",
    price: 4200,
    description: "Set of 2 cushion covers in natural linen fabric with hand block-printed motifs using Iron oxide and natural pigments. Covers are removable and machine washable.",
    origin: "Bagru, Rajasthan",
    material: "100% Natural Linen",
    dimensions: "45 × 45 cm each",
    finish: "Natural Dye Block Print",
    rating: 4,
    reviewCount: 42,
    imageColor: "#D4C4A8",
    imageUrl: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80&fit=crop",
    featured: false,
  },
  {
    id: "terracotta-garden-planter",
    name: "Terracotta Garden Planter",
    category: "POTTERY",
    price: 3500,
    description: "Large hand-thrown terracotta planter with a hand-applied matte glaze. Drainage hole at base. Suitable for indoor and outdoor use. Fired at high temperature for durability.",
    origin: "Khurja, Uttar Pradesh",
    material: "High-grade terracotta clay",
    dimensions: "40 cm H × 35 cm Diameter",
    finish: "Matte oxide glaze",
    rating: 4,
    reviewCount: 27,
    imageColor: "#C07850",
    imageUrl: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80&fit=crop",
    featured: false,
  },
  {
    id: "hammered-copper-lamp",
    name: "Hand-Hammered Copper Lamp",
    category: "LIGHTING",
    price: 14000,
    description: "Ceiling pendant in hand-hammered copper sheeting. Creates warm dappled light patterns on surrounding walls. Comes with standard E27 fitting.",
    origin: "Moradabad, Uttar Pradesh",
    material: "16-gauge copper, hand-hammered",
    dimensions: "35 cm H × 28 cm Diameter",
    finish: "Living copper (natural patina)",
    rating: 5,
    reviewCount: 16,
    imageColor: "#B87333",
    imageUrl: "https://images.unsplash.com/photo-1513506003901-1e6a35068a9e?w=800&q=80&fit=crop",
    featured: false,
  },
  {
    id: "mango-wood-bookshelf",
    name: "Mango Wood Bookshelf",
    category: "WOODWORK",
    price: 28500,
    description: "Five-shelf solid mango wood bookshelf with natural grain variations. A sustainable choice — mango wood is harvested from trees that no longer produce fruit.",
    origin: "Jodhpur, Rajasthan",
    material: "Solid Mango Wood",
    dimensions: "90 × 30 × 180 cm",
    finish: "Natural wax, sealed",
    rating: 4,
    reviewCount: 11,
    imageColor: "#A0784A",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&fit=crop",
    featured: false,
  },
];

export const categories = ["ALL", "WOODWORK", "TEXTILES", "POTTERY", "DECOR", "LIGHTING"];

export const getFeaturedProducts = () => products.filter((p) => p.featured);

export const getProductById = (id: string) => products.find((p) => p.id === id);

export const getRelatedProducts = (current: Product, count = 4) =>
  products.filter((p) => p.id !== current.id).slice(0, count);

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
