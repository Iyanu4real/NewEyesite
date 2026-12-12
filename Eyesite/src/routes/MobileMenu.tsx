import { Link} from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Home, Glasses, Cpu, CalendarDays, Info, ShoppingBag, ArrowUpRight } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";

const links = [
  { to: "/", label: "Home", hint: "Start here", icon: Home },
  { to: "/mall", label: "Visit Our Online Shop", hint: "Purchase your favorite frames", icon: Glasses },
  { to: "/technology", label: "Get Our Mobile App", hint: "Instruments & app", icon: Cpu },
  { to: "/book", label: "Book A Session With Us", hint: "Eye exams & fittings", icon: CalendarDays },
  { to: "/about", label: "Who/What is Eyesite", hint: "Our story & team", icon: Info },
  { to: "/cart", label: "Cart", hint: "Your selection", icon: ShoppingBag },
] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button aria-label="Open menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-sm transition-transform active:scale-95 md:hidden">
          <Menu className="h-5 w-5" strokeWidth={1.8} />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-[86%] max-w-sm flex-col border-l-0 bg-background p-0">
        <div className="bg-primary px-6 pb-8 pt-10 text-primary-foreground">
          <SheetTitle className="text-[10px] font-semibold tracking-[0.25em] text-primary-foreground/70">EYESITE VENTURES</SheetTitle>
          <p className="mt-3 text-2xl font-semibold leading-tight">See clearly,<br />look sharp.</p>
        </div>
        <nav className="flex flex-1 flex-col gap-2 px-4 py-6">
          {links.map((l, i) => {
            const Icon = l.icon;
            return (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "bg-secondary text-primary" }}
                className="group flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors hover:bg-muted">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-sm">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <span className="flex-1">
                  <span className="block text-base font-semibold">{l.label}</span>
                  <span className="block text-xs text-muted-foreground">{l.hint}</span>
                </span>
                {l.to === "/cart" && count > 0 ? (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">{count}</span>
                ) : (
                  <span className="text-[10px] font-semibold text-muted-foreground">0{i + 1}</span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="p-4">
          <Link to="/book" onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-primary-foreground shadow-lg">
            Book an appointment <ArrowUpRight className="h-4 w-4"/>
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
