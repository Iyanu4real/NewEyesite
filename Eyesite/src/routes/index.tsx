import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, ShoppingBag, Play, Leaf, BookOpen } from "lucide-react";
import { useCart } from "@/lib/cart";
import hero from "@/assets/ceo.webp";
import eye from "@/assets/eye.jpg";
import logo from "@/assets/logo.webp";
import { FloatingContactDock } from "@/components/FloatingContactDock";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/routes/MobileMenu";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eyesite - Buy Quality Eyeglasses, Sunglasses & Eye Care Products in Warri, Delta State, Nigeria." },
      {
        name: "description",
        content: "Shop quality eyeglasses, sunglasses, contact lenses and eye care products at Eyesite. Fast delivery in Warri, Delta State & Nigeria at Affordable prices.",
      },
      { property: "og:title", content: "Eyesite, Warri, Delta State, Nigeria." },
      {
        property: "og:description",
        content: "Shop quality eyeglasses, sunglasses, contact lenses and eye care products at Eyesite. Fast delivery in Warri, Delta State & Nigeria at Affordable prices.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Logo() {
  return (
    <a href="/" className="flex items-center gap-2 text-primary">
      <img src={logo} alt="logo" width={34} height={34} w-auto="true" />
      <span className="text-[11px] font-semibold leading-[1.05] tracking-wide">
        EYESITE
        <br />
        VENTURES
      </span>
    </a>
  );
}

function Index() {
  const { count } = useCart();
  const [tab, setTab] = useState<"individual" | "business">("individual");
  return (
    <div className="mobile-home h-dvh overflow-hidden bg-background font-sans text-foreground md:h-auto md:min-h-screen md:overflow-visible">
      <div className="relative mx-auto flex h-full max-w-[1440px] overflow-hidden md:h-auto md:min-h-screen">
        {/* main */}
        <div className="relative flex min-w-0 flex-1 flex-col md:block">
          <header className="relative z-20 flex shrink-0 items-center justify-between px-6 py-5 md:px-8 md:py-6 lg:px-12">
            <Logo />
            <nav className="hidden gap-8 text-sm font-medium md:flex">
              <Link to="/mall" className="transition-opacity hover:opacity-70">
                Online Shop
              </Link>
              <Link to="/book" className="transition-opacity hover:opacity-70">
                Book
              </Link>
              <Link to="/about" className="transition-opacity hover:opacity-70">
                About
              </Link>
              <Link to="/technology" className="transition-opacity hover:opacity-70">Get our app</Link>
              <a
                href="https://www.google.com/maps/place/Eyesite/@5.5317225,5.7385238,17z/data=!4m14!1m7!3m6!1s0x1041b34f79c97aa5:0xbdcd553bb12b8e88!2sEyesite!8m2!3d5.5317172!4d5.7410987!16s%2Fg%2F11snjd78f1!3m5!1s0x1041b34f79c97aa5:0xbdcd553bb12b8e88!8m2!3d5.5317172!4d5.7410987!16s%2Fg%2F11snjd78f1?entry=ttu&g_ep=EgoyMDI2MTAyMC4wIKXMDSoASAFQAw%3D%3D"
                className="hover:opacity-70"
              >
                Location
              </a>
            </nav>
            <div className="flex w-24 justify-end"><MobileMenu /></div>
          </header>

          <section className="static flex min-h-0 flex-1 md:relative md:grid md:min-h-[calc(100vh-88px)] lg:grid-cols-[1fr_1.3fr]">
            <div className="mobile-home-copy relative z-20 flex w-full flex-col justify-end px-6 pb-28 pt-4 md:w-auto md:justify-center md:px-8 md:py-16 lg:pl-28">
              <p className="mb-3 text-xs font-semibold tracking-wider">BE PRO-ACTIVE</p>
              <h1 className="mobile-home-title text-5xl font-semibold leading-[1.05] lg:text-6xl">
                Take care
                <br />
                of your
                <br />
                eyes
              </h1>
              <div className="mobile-home-actions mt-6 flex flex-col items-start gap-3 md:mt-10 md:flex-row md:flex-wrap">
                <Button asChild variant="outline" className="h-11 w-56 max-w-[calc(100%-4rem)] rounded-none border-2 border-primary bg-background/80 px-5 text-xs font-semibold hover:bg-primary hover:text-primary-foreground md:w-fit md:max-w-none md:px-10">
                <Link to="/mall">
                  VISIT OUR ONLINE SHOP
                </Link>
                </Button>
                <Button asChild className="h-11 w-56 max-w-[calc(100%-4rem)] rounded-none border-2 border-primary px-5 text-xs font-semibold md:w-fit md:max-w-none md:px-10">
                <Link to="/book">
                  BOOK APPOINTMENT
                </Link>
                </Button>
              </div>
            </div>

            <div className="absolute inset-0 flex items-end justify-center md:relative md:inset-auto">
              <img
                src={hero}
                alt="CEO"
                width={1024}
                height={1280}
                className="absolute inset-0 z-0 h-full w-full object-cover object-top md:relative md:inset-auto md:h-[85vh] md:max-h-[820px] md:w-auto md:object-contain md:mix-blend-multiply md:[mask-image:radial-gradient(ellipse_70%_75%_at_50%_55%,black_60%,transparent_100%)]" />
              <svg aria-hidden="true" focusable="false" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
                className="home-optics-overlay pointer-events-none absolute inset-0 z-10 h-full w-full text-primary">
                <g transform="translate(1050 445)">
                  <g className="home-optics-orbit">
                    <ellipse cx="0" cy="0" rx="350" ry="285" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth="1.4" />
                    <ellipse cx="0" cy="0" rx="290" ry="235" fill="none" stroke="currentColor" strokeOpacity=".17" strokeWidth="1.2" strokeDasharray="3 11" />
                    <ellipse cx="0" cy="0" rx="220" ry="178" fill="none" stroke="currentColor" strokeOpacity=".14" strokeWidth="1.2" transform="rotate(-24)" />
                    <path d="M-350 0 C-230 -45 -120 -45 0 0 S230 45 350 0" fill="none" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.3" />
                    <g fill="none" stroke="currentColor" strokeOpacity=".3" strokeWidth="1.5">
                      <path d="M0 -315v-22" />
                      <path d="M0 -315v-22" transform="rotate(45)" />
                      <path d="M0 -315v-22" transform="rotate(90)" />
                      <path d="M0 -315v-22" transform="rotate(135)" />
                      <path d="M0 -315v-22" transform="rotate(180)" />
                      <path d="M0 -315v-22" transform="rotate(225)" />
                      <path d="M0 -315v-22" transform="rotate(270)" />
                      <path d="M0 -315v-22" transform="rotate(315)" />
                    </g>
                  </g>
                  <g className="home-optics-counter-orbit">
                    <ellipse cx="0" cy="0" rx="168" ry="132" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth="1.4" strokeDasharray="14 18" transform="rotate(32)" />
                    <path d="M-174 -82 A195 145 0 0 1 154 -92" fill="none" stroke="currentColor" strokeOpacity=".32" strokeWidth="2" />
                  </g>
                  <g className="home-optics-pulse">
                    <circle cx="0" cy="0" r="12" fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="1.2" />
                    <circle cx="0" cy="0" r="3" fill="currentColor" fillOpacity=".34" />
                  </g>
                  <g transform="translate(148 -112)">
                    <g className="home-optics-glint">
                      <path d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" fill="currentColor" fillOpacity=".34" />
                      <circle cx="0" cy="0" r="22" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth="1" />
                    </g>
                  </g>
                </g>
                <path d="M0 665 C270 560 440 550 640 620 S1030 755 1440 585" fill="none" stroke="currentColor" strokeOpacity=".1" strokeWidth="9" />
                <path className="home-optics-sweep" d="M0 665 C270 560 440 550 640 620 S1030 755 1440 585" fill="none" stroke="currentColor" strokeOpacity=".36" strokeWidth="1.6" />
                <g transform="translate(875 175)">
                  <g className="home-floating-icon home-floating-glasses-a" fill="none" stroke="currentColor" strokeOpacity=".56" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="-9" cy="0" r="7" />
                    <circle cx="9" cy="0" r="7" />
                    <path d="M-2 -2q2-3 4 0M-16 -3l-5-3M16 -3l5-3" />
                  </g>
                </g>
                <g transform="translate(890 295)">
                  <g className="home-floating-icon home-floating-drop-a" fill="none" stroke="currentColor" strokeOpacity=".56" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M0-16C-4-9-11-2-11 5a11 11 0 0 0 22 0C11-2 4-9 0-16Z" />
                    <path d="M-4 5a4 4 0 0 0 4 4" />
                  </g>
                </g>
                <g transform="translate(850 585)">
                  <g className="home-floating-icon home-floating-glasses-b" fill="none" stroke="currentColor" strokeOpacity=".56" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="-9" cy="0" r="7" />
                    <circle cx="9" cy="0" r="7" />
                    <path d="M-2 -2q2-3 4 0M-16 -3l-5-3M16 -3l5-3" />
                  </g>
                </g>
                <g transform="translate(840 430)">
                  <g className="home-floating-icon home-floating-drop-b" fill="none" stroke="currentColor" strokeOpacity=".56" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M0-16C-4-9-11-2-11 5a11 11 0 0 0 22 0C11-2 4-9 0-16Z" />
                    <path d="M-4 5a4 4 0 0 0 4 4" />
                  </g>
                </g>
              </svg>
            </div>
          </section>

          {/* floating cards */}
          <div className="absolute right-0 top-[33%] z-20 hidden lg:block">
            <div className="flex w-[142px] flex-col">
              <img
                src={eye}
                alt="Close-up of an eye"
                width={816}
                height={816}
                loading="lazy"
                className="aspect-square h-full w-full object-cover"
              />
              <div className="flex aspect-square w-full flex-col items-center justify-center gap-4 bg-primary text-primary-foreground">
                <Leaf className="h-8 w-8" strokeWidth={1.3} />
                <span className="text-[10px] tracking-wider">100% ECO</span>
              </div>
            </div>
          </div>
        </div>

        {/* right rail */}
        <aside className="relative hidden w-[210px] flex-col border-l border-border lg:flex">
          <div className="flex h-[68px] items-stretch justify-end">
            <button className="flex w-24 items-center justify-center text-muted-foreground">
              <Mail className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <Link
              to="/cart"
              aria-label="Cart"
              className="relative flex w-[68px] items-center justify-center bg-primary text-primary-foreground"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute right-4 top-4 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary-foreground text-[8px] font-semibold text-primary">
                  {count}
                </span>
              )}
            </Link>
          </div>

          <div className="absolute left-0 top-[33%] z-30 flex h-[142px] w-[160px] flex-col justify-center bg-card p-5">
            <button
              aria-label="Play video"
              className="absolute -left-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-primary/20"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
            </button>
            <span className="mb-1 pl-4 text-[10px] text-muted-foreground">Video</span>
            <p className="pl-4 text-[13px] font-semibold leading-snug">
              How to protect your eyes from blue light
            </p>
          </div>

          <div className="mt-auto flex flex-col items-center gap-2 pb-10">
            <div className="flex h-8 w-8 items-center justify-center bg-card shadow-sm">
              <BookOpen className="h-4 w-4" strokeWidth={1.4} />
            </div>
            <span className="mt-2 text-[11px] font-semibold tracking-wide">TESTIMONIALS</span>
            <a href="#" className="text-[10px] text-muted-foreground">
              Learn more
            </a>
          </div>
        </aside>
      </div>
      <FloatingContactDock />
    </div>
  );
}
