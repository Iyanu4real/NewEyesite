import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartItem = { id: string; lens: string; qty: number };
type Cart = {
  items: CartItem[];
  count: number;
  add: (id: string, lens: string) => void;
  setQty: (id: string, lens: string, qty: number) => void;
  remove: (id: string, lens: string) => void;
  clear: () => void;
};

const Ctx = createContext<Cart | null>(null);
const fallback: Cart = { items: [], count: 0, add: () => {}, setQty: () => {}, remove: () => {}, clear: () => {} };
const KEY = "oli-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify(items)); }, [items, ready]);

  const same = (i: CartItem, id: string, lens: string) => i.id === id && i.lens === lens;
  const value: Cart = {
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    add: (id, lens) =>
      setItems((s) => (s.some((i) => same(i, id, lens)) ? s.map((i) => (same(i, id, lens) ? { ...i, qty: i.qty + 1 } : i)) : [...s, { id, lens, qty: 1 }])),
    setQty: (id, lens, qty) =>
      setItems((s) => (qty < 1 ? s.filter((i) => !same(i, id, lens)) : s.map((i) => (same(i, id, lens) ? { ...i, qty } : i)))),
    remove: (id, lens) => setItems((s) => s.filter((i) => !same(i, id, lens))),
    clear: () => setItems([]),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  // Fallback keeps pages rendering if shown outside the provider (e.g. error/not-found screens).
  return useContext(Ctx) ?? fallback;
}
