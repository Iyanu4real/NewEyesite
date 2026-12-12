import { describe, expect, it } from "vitest";

import { brands, materials, products, searchProducts } from "@/lib/products";

describe("Collection search", () => {
  it("returns every frame when nothing is typed", () => {
    expect(searchProducts("   ")).toHaveLength(products.length);
  });

  it("matches frames by material, ignoring case", () => {
    expect(searchProducts("ACETATE").map((p) => p.id)).toEqual(["harbor", "velvet", "atlas", "riviera"]);
  });

  it("matches frames by brand", () => {
    expect(searchProducts("verano").map((p) => p.id)).toEqual(["harbor", "velvet"]);
  });

  it("matches a frame by its own name", () => {
    expect(searchProducts("luna").map((p) => p.id)).toEqual(["luna"]);
  });

  it("requires every typed word to match somewhere on the frame", () => {
    expect(searchProducts("acetate square").map((p) => p.id)).toEqual(["harbor", "atlas"]);
  });

  it("returns nothing for a brand that is not sold", () => {
    expect(searchProducts("gucci")).toEqual([]);
  });

  it("offers every brand and material as quick picks", () => {
    expect(brands).toEqual(["Aurum", "Nordkraft", "Solstice", "Verano"]);
    expect(materials).toEqual(["Acetate", "Metal"]);
  });
});
