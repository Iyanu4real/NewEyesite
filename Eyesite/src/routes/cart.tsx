import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { useCart } from "@/lib/cart";
import { getProduct } from "@/lib/products";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Eyesite Ventures" },
      {
        name: "description",
        content: "Review your selected frames, adjust quantities and see your subtotal.",
      },
      { property: "og:title", content: "Your Cart — Eyesite Ventures" },
      {
        property: "og:description",
        content: "Review your selected frames, adjust quantities and see your subtotal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, setQty, remove, count } = useCart();
  const rows = items.flatMap((i) => {
    const p = getProduct(i.id);
    return p ? [{ ...i, p }] : [];
  });
  const subtotal = rows.reduce((s, r) => s + r.p.price * r.qty, 0);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />
      <section className="px-6 pt-12 pb-8 lg:px-12">
        <p className="mb-2 text-xs font-semibold tracking-wider">YOUR SELECTION</p>
        <h1 className="text-4xl font-semibold lg:text-5xl">Shopping Cart</h1>
      </section>

      {rows.length === 0 ? (
        <div className="px-6 pb-20 lg:px-12">
          <p className="mb-6 text-muted-foreground">Your cart is empty.</p>
          <Link
            to="/mall"
            className="inline-block border-2 border-primary px-8 py-3 text-xs font-semibold hover:bg-primary hover:text-primary-foreground"
          >
            BROWSE FRAMES
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 px-6 pb-20 lg:grid-cols-[1fr_340px] lg:px-12">
          <ul className="space-y-4">
            {rows.map((r) => (
              <li key={r.id + r.lens} className="flex items-center gap-5 bg-card p-4">
                <Link to="/mall/$id" params={{ id: r.id }} className="shrink-0 bg-muted">
                  <img
                    src={r.p.image}
                    alt={r.p.name}
                    width={816}
                    height={816}
                    loading="lazy"
                    className="h-24 w-24 object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">{r.p.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {r.p.color} · {r.lens} lenses
                  </p>
                  <p className="mt-1 text-sm">₦{r.p.price}</p>
                </div>
                <div className="flex items-center border border-border">
                  <button
                    aria-label="Decrease"
                    onClick={() => setQty(r.id, r.lens, r.qty - 1)}
                    className="p-2 hover:bg-muted"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">{r.qty}</span>
                  <button
                    aria-label="Increase"
                    onClick={() => setQty(r.id, r.lens, r.qty + 1)}
                    className="p-2 hover:bg-muted"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span className="hidden w-20 text-right font-semibold sm:block">
                  ₦{r.p.price * r.qty}
                </span>
                <button
                  aria-label="Remove"
                  onClick={() => remove(r.id, r.lens)}
                  className="p-2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>

          <aside className="h-fit bg-card p-6">
            <h2 className="mb-5 text-lg font-semibold">Order summary</h2>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Items</span>
              <span>{count}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm text-muted-foreground">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="mt-5 flex justify-between border-t border-border pt-5 text-lg font-semibold">
              <span>Subtotal</span>
              <span data-testid="subtotal">₦{subtotal}</span>
            </div>
            <Link
              to="/checkout"
              className="mt-6 block w-full bg-primary py-4 text-center text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              CHECKOUT
            </Link>
            <Link
              to="/mall"
              className="mt-3 block text-center text-xs text-muted-foreground hover:text-foreground"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
