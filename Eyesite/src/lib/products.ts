import round from "@/assets/glasses-round.jpg";
import square from "@/assets/glasses-square.jpg";
import cateye from "@/assets/glasses-cateye.jpg";
import aviator from "@/assets/glasses-aviator.jpg";

export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  shape: "Round" | "Square" | "Cat-eye" | "Aviator";
  type: "Eyeglasses" | "Sunglasses";
  material: "Metal" | "Acetate";
  gender: "Women" | "Men" | "Unisex";
  color: string;
  image: string;
  description: string;
  rating: number;
  stock: number;
  isNew?: boolean;
};

// Sample data only — brand names, ratings and stock quantities below are placeholders.
export const products: Product[] = [
 { id: "luna", name: "Luna", brand: "Aurum", price: 12900, shape: "Round", type: "Eyeglasses", material: "Metal", gender: "Unisex", color: "Matte Black", image: round, isNew: true, rating: 5.0, stock: 8, description: "Featherlight round frames in matte black steel with adjustable nose pads for all-day comfort." },
  { id: "harbor", name: "Harbor", brand: "Verano", price: 14900, shape: "Square", type: "Eyeglasses", material: "Acetate", gender: "Men", color: "Tortoise", image: square, rating: 4.5, stock: 5, description: "Bold square acetate frames hand-polished in a warm tortoiseshell finish." },
  { id: "velvet", name: "Velvet", brand: "Verano", price: 15900, shape: "Cat-eye", type: "Sunglasses", material: "Acetate", gender: "Women", color: "Navy", image: cateye, isNew: true, rating: 4.0, stock: 3, description: "A modern cat-eye in deep navy with polarized lenses offering full UV400 protection." },
  { id: "pilot", name: "Pilot", brand: "Aurum", price: 13900, shape: "Aviator", type: "Eyeglasses", material: "Metal", gender: "Unisex", color: "Gold", image: aviator, rating: 4.5, stock: 10, description: "Classic aviator silhouette in polished gold with a slim double bridge." },
  { id: "orbit", name: "Orbit", brand: "Nordkraft", price: 11900, shape: "Round", type: "Eyeglasses", material: "Metal", gender: "Women", color: "Black", image: round, rating: 4.0, stock: 6, description: "Minimal round wire frames that pair effortlessly with any look." },
  { id: "atlas", name: "Atlas", brand: "Nordkraft", price: 16900, shape: "Square", type: "Eyeglasses", material: "Acetate", gender: "Unisex", color: "Havana", image: square, rating: 4.5, stock: 4, description: "Thick-rim square frames with reinforced hinges built to last." },
  { id: "riviera", name: "Riviera", brand: "Solstice", price: 17900, shape: "Cat-eye", type: "Sunglasses", material: "Acetate", gender: "Women", color: "Midnight", image: cateye, rating: 5.0, stock: 2, description: "Statement sunglasses with gradient lenses for sunny city days." },
  { id: "skyline", name: "Skyline", brand: "Solstice", price: 18900, shape: "Aviator", type: "Sunglasses", material: "Metal", gender: "Men", color: "Gold", image: aviator, isNew: true, rating: 4.0, stock: 7, description: "Lightweight aviators with blue-light filtering lenses for screens and sun alike." },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const brands = Array.from(new Set(products.map((p) => p.brand))).sort();
export const materials = Array.from(new Set(products.map((p) => p.material))).sort();

const haystack = (p: Product) =>
  [p.name, p.brand, p.material, p.color, p.shape, p.type, p.gender, p.description].join(" ").toLowerCase();

// Every word typed must appear somewhere on the frame: name, brand, material,
// colour, shape, type or description. Empty search returns everything.
export const searchProducts = (query: string, list: Product[] = products) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [...list];
  return list.filter((p) => {
    const text = haystack(p);
    return words.every((w) => text.includes(w));
  });
};
