import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { brands, materials, products, searchProducts, type Product } from "@/lib/products";

export const Route = createFileRoute("/mall/")({
  head: () => ({
    meta: [
      { title: "Shop Quality Optical/Fashion Eyeglasses & Sunglasses Online in Nigeria | Eyesite Warri, Delta state, Nigeria." },
      { name: "description", content: "Browse trendy eyeglasses, sunglasses and eye care products in Nigeria. Order online and get fast delivery anywhere in Warri Delta State, Nigeria." },
      { property: "og:title", content: "Best Eye store in Nigeria — Eyesite Warri, Delta state, Nigeria." },
      { property: "og:description", content: "Browse trendy eyeglasses, sunglasses and eye care products in Nigeria. Order online and get fast delivery anywhere in Warri Delta State, Nigeria." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Collection,
});

const filters = {
  type: ["Eyeglasses", "Sunglasses"],
  shape: ["Round", "Square", "Cat-eye", "Aviator"],
  material: ["Metal", "Acetate"],
  gender: ["Women", "Men", "Unisex"],
} as const;
type Key = keyof typeof filters;

type FilterControlsProps = {
  sel: Record<Key, string[]>;
  maxPrice: number;
  onToggle: (key: Key, value: string) => void;
  onMaxPriceChange: (value: number) => void;
  onReset: () => void;
};

function FilterControls({ sel, maxPrice, onToggle, onMaxPriceChange, onReset }: FilterControlsProps) {
  return (
    <>
      {(Object.keys(filters) as Key[]).map((k) => (
        <div key={k}>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider">{k}</h3>
          <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-2.5">
            {filters[k].map((v) => (
              <label key={v} className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
                <input type="checkbox" checked={sel[k].includes(v)} onChange={() => onToggle(k, v)} className="h-4 w-4 accent-primary" />
                {v}
              </label>
            ))}
          </div>
        </div>
      ))}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider">Max price: ${maxPrice}</h3>
        <input
          type="range"
          min={100}
          max={200}
          step={10}
          value={maxPrice}
          aria-label="Maximum price"
          onChange={(e) => onMaxPriceChange(+e.target.value)}
          className="w-full accent-primary"
        />
      </div>
      <button type="button" onClick={onReset} className="border-2 border-primary px-6 py-2 text-xs font-semibold hover:bg-primary hover:text-primary-foreground">
        RESET FILTERS
      </button>
    </>
  );
}

function Collection() {
  const [sel, setSel] = useState<Record<Key, string[]>>({ type: [], shape: [], material: [], gender: [] });
  const [maxPrice, setMaxPrice] = useState(200000);
  const [sort, setSort] = useState("featured");
  const [q, setQ] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggle = (k: Key, v: string) =>
    setSel((s) => ({ ...s, [k]: s[k].includes(v) ? s[k].filter((x) => x !== v) : [...s[k], v] }));

  const list = useMemo(() => {
    const r = searchProducts(q).filter(
      (p) => p.price <= maxPrice && (Object.keys(sel) as Key[]).every((k) => !sel[k].length || sel[k].includes(p[k as keyof Product] as string)),
    );
    if (sort === "low") r.sort((a, b) => a.price - b.price);
    if (sort === "high") r.sort((a, b) => b.price - a.price);
    return r;
  }, [sel, maxPrice, sort, q]);

  const resetFilters = () => {
    setSel({ type: [], shape: [], material: [], gender: [] });
    setMaxPrice(200000);
    };

  const reset = () => {
    resetFilters();
    setQ("");
  };

  const pick = (v: string) => setQ((cur) => (cur.toLowerCase() === v.toLowerCase() ? "" : v));

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />
      <section className="px-6 pt-12 pb-8 lg:px-12">
        <p className="mb-2 text-xs font-semibold tracking-wider">OUR FRAMES</p>
        <h1 className="text-4xl font-semibold lg:text-5xl">The Collection</h1>
       
        <div className="mt-8 max-w-2xl">
          <label htmlFor="frame-search" className="sr-only">
            Search on Eyemall
          </label>
          <div className="flex items-center gap-3 rounded-full border border-border bg-card px-5 py-3.5 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
            <Search className="h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.8} />
            <input
              id="frame-search"
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search on Eyemall by Brand or Material…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            {q && (
              <button
                onClick={() => setQ("")}
                aria-label="Clear search"
                className="shrink-0 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" strokeWidth={2}/>
              </button>
            )}
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-16 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Material</span>
              {materials.map((v) => (
                <button
                  key={v}
                  onClick={() => pick(v)}
                  aria-pressed={q.toLowerCase() === v.toLowerCase()}
                  className={
                    q.toLowerCase() === v.toLowerCase()
                      ? "rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground"
                      : "rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-primary hover:text-primary"
                  }
                >
                  {v}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-16 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Brand</span>
              {brands.map((v) => (
                <button
                  key={v}
                  onClick={() => pick(v)}
                  aria-pressed={q.toLowerCase() === v.toLowerCase()}
                  className={
                    q.toLowerCase() === v.toLowerCase()
                      ? "rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground"
                      : "rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-primary hover:text-primary"
                  }
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div> 
      </section>

      <div className="grid gap-10 px-6 pb-20 lg:grid-cols-[240px_1fr] lg:px-12">
        <aside className="hidden space-y-8 md:block">
          <FilterControls sel={sel} maxPrice={maxPrice} onToggle={toggle} onMaxPriceChange={setMaxPrice} onReset={reset} />
        </aside>

        <div>
          <div className="mb-6 flex flex-wrap items-center gap-3 text-sm">
            <span className="mr-auto text-muted-foreground">
              {q.trim()
                ? `${list.length} ${list.length === 1 ? "frame" : "frames"} for "${q.trim()}"`
                : `${list.length} frames`}
            </span>
            {q.trim() && (
              <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
                <SheetTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-primary shadow-sm transition active:scale-95 md:hidden"
                  >
                    <SlidersHorizontal className="h-4 w-4" strokeWidth={1.8} />
                    Filter
                  </button>
                </SheetTrigger>
                <SheetContent side="bottom" className="max-h-[85dvh] gap-0 overflow-y-auto rounded-t-[15px] px-6 pb-6 pt-8">
                  <SheetHeader className="pr-8 text-left">
                    <SheetTitle>Filter frames</SheetTitle>
                    <SheetDescription>Your results update as you choose.</SheetDescription>
                  </SheetHeader>
                  <div className="mt-6 space-y-8">
                    <FilterControls sel={sel} maxPrice={maxPrice} onToggle={toggle} onMaxPriceChange={setMaxPrice} onReset={resetFilters} />
                  </div>
                  <SheetClose asChild>
                    <button
                      type="button"
                      className="mt-8 w-full rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition active:scale-[0.99]"
                    >
                      Show {list.length} {list.length === 1 ? "frame" : "frames"}
                    </button>
                  </SheetClose>
                </SheetContent>
              </Sheet>
            )}
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="max-w-full border border-border bg-card px-3 py-2">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>
          {list.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground">
              <p>{q.trim() ? `No frames match "${q.trim()}".` : "No frames match these filters."}</p>
              {q.trim() && (
                <button onClick={() => setQ("")} className="mt-4 border-2 border-primary px-6 py-2 text-xs font-semibold hover:bg-primary hover:text-primary-foreground">
                  CLEAR SEARCH
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((p) => (
                <Link key={p.id} to="/mall/$id" params={{ id: p.id }} className="group overflow-hidden rounded-[15px] bg-card shadow-sm ring-1 ring-border/60 transition-shadow hover:shadow-lg">
                  <div className="relative overflow-hidden bg-muted">
                    {p.isNew && <span className="absolute left-3 top-3 z-10 bg-primary px-2 py-1 text-[10px] font-semibold text-primary-foreground">NEW</span>}
                    <img src={p.image} alt={p.name} width={816} height={816} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex items-start justify-between p-5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{p.brand}</p>
                      <h3 className="font-semibold">{p.name}</h3>
                      <p className="text-xs text-muted-foreground">{p.shape} · {p.color} · {p.material}</p>
                    </div>
                    <span className="font-semibold">₦{p.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
