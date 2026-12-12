import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { ProductRating } from "@/routes/ProductRating";
import { SiteHeader } from "@/components/SiteHeader";
import { useCart } from "@/lib/cart";
import { getProduct, products } from "@/lib/products";

export const Route = createFileRoute("/mall/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.product.name} — | Eyesite Warri, Delta state, Nigeria` : "Frame not found";
    const d = loaderData?.product.description ?? "This frame is unavailable.";
    return {
      meta: [
        { title: t }, { name: "description", content: d },
        { property: "og:title", content: t }, { property: "og:description", content: d },
        { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />
      <div className="p-20 text-center">
        <p className="mb-4">This frame doesn't exist.</p>
        <Link to="/mall" className="underline">Back to collection</Link>
      </div>
    </div>
  ),
  component: Detail,
});

const lenses = ["Standard", "Blue light filter", "Photochromic"];

function Detail() {
  const { product: p } = Route.useLoaderData();
  const [lens, setLens] = useState<string>("Standard");
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const related = products.filter((x) => x.id !== p.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />
      <div className="px-6 py-8 lg:px-12">
        <Link to="/mall" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to collection
        </Link>
      </div>

      <section className="grid gap-12 px-6 pb-16 lg:grid-cols-2 lg:px-12">
        <div className="bg-muted">
          <img src={p.image} alt={p.name} width={816} height={816} className="aspect-square w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="mb-2 text-xs font-semibold tracking-wider">{p.type.toUpperCase()}</p>
          <h1 className="text-5xl font-semibold">{p.name}</h1>
          <ProductRating rating={p.rating} stock={p.stock} className="mt-3 text-sm" />
          <p className="mt-3 text-2xl font-semibold">₦{p.price}</p>
          <p className="mt-6 max-w-md text-muted-foreground">{p.description}</p>

          <dl className="mt-8 grid max-w-md grid-cols-2 gap-4 text-sm">
            {([["Brand", p.brand], ["Shape", p.shape], ["Material", p.material], ["Color", p.color], ["Fit", p.gender]] as [string, string][]).map(([k, v]) => (
              <div key={k} className="bg-card p-4">
                <dt className="text-xs text-muted-foreground">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-8 mb-3 text-xs font-semibold tracking-wider">LENS TYPE</h3>
          <div className="flex flex-wrap gap-2">
            {lenses.map((l) => (
              <button key={l} onClick={() => setLens(l)}
                className={`px-4 py-2 text-sm transition-colors ${lens === l ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"}`}>
                {l}
              </button>
            ))}
          </div>

          <button onClick={() => { add(p.id, lens); setAdded(true); setTimeout(() => setAdded(false), 1500); }}
            className="mt-10 inline-flex w-fit items-center gap-2 bg-primary px-10 py-4 text-xs font-semibold text-primary-foreground hover:opacity-90">
            {added ? <><Check className="h-4 w-4" /> ADDED TO CART</> : "ADD TO CART"}
          </button>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-12">
        <h2 className="mb-6 text-2xl font-semibold">You may also like</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {related.map((r) => (
            <Link key={r.id} to="/mall/$id" params={{ id: r.id }} className="group bg-card hover:shadow-lg">
              <img src={r.image} alt={r.name} width={816} height={816} loading="lazy" className="aspect-square w-full object-cover" />
              <div className="flex items-start justify-between p-4">
                <div>
                  <span className="font-semibold">{r.name}</span>
                  <ProductRating rating={r.rating} stock={r.stock} />
                </div>
                <span>₦{r.price}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
