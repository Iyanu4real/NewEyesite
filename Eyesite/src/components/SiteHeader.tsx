import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import logo from "@/assets/logo.webp";
import { MobileMenu } from "@/routes/MobileMenu";

export function SiteHeader() {
  const { count } = useCart();
  return (
    <header className="flex items-center justify-between border-b border-border px-6 py-5 lg:px-12">
      <Link to="/" className="flex items-center gap-2 text-primary">
      <img src={logo} alt="logo" width={34} height={34} w-auto="true"/>
        <span className="text-[11px] font-semibold leading-[1.05] tracking-wide">
          EYESITE<br />VENTURES
        </span>
      </Link>
      <nav className="hidden gap-8 text-sm font-medium md:flex">
        <Link to="/" className="hover:opacity-70">Home</Link>
        <Link to="/mall" className="hover:opacity-70" activeProps={{ className: "underline underline-offset-8" }}>Online Shop</Link>
        <Link to="/book" className="hover:opacity-70" activeProps={{ className: "underline underline-offset-8" }}>Book</Link>
        <a href="/about" className="hover:opacity-70">About</a>
      <Link to="/technology" className="hover:opacity-70" activeProps={{ className: "underline underline-offset-8" }}>Get Our App</Link>
      </nav>
      <div className="flex items-center gap-2">
      <MobileMenu />
      <Link to="/cart" aria-label="Cart" className="relative flex h-11 w-11 items-center justify-center bg-primary text-primary-foreground">
        <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
        {count > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-foreground px-1 text-[10px] font-semibold text-primary ring-1 ring-primary">{count}</span>}
      </Link>
      </div>
    </header>
  );
}
