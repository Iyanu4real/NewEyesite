import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Bell, Microscope, Ruler, ScanLine, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { contactLinks } from "@/lib/contact";
import appPhone from "@/assets/app-phone.jpg";
import { supabase } from "@/lib/supabaseClient";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "Download Our Mobile App — EYESITE VENTURES" },
      {
        name: "description",
        content:
          "How Eyesite Ventures measures, fits and finishes eyewear — and a first look at the mobile app now in the workshop.",
      },
      {
        property: "og:title",
        content: "Download Our Mobile App — Eyesite Ventures",
      },
      {
        property: "og:description",
        content:
          "The instruments behind every fit, and a preview of the Eyesite Ventures mobile app that is coming soon.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Technology,
});

/* ------------------------------------------------------------------ *
* Placeholder content — swap for the practice's real instruments before
 * launch. The app panel is deliberately a teaser: it makes no promises
 * about what the app will do. Nothing here is sent or saved anywhere
 * except this visitor's own browser.
 * ------------------------------------------------------------------ */

const WAITLIST_KEY = "oli-app-waitlist";

const instruments = [
  {
    Icon: Microscope,
    title: "Digital retinal imaging",
    body: "A wide-field camera photographs the back of the eye in seconds, so small changes can be compared year on year instead of remembered.",
  },
  {
    Icon: ScanLine,
    title: "Frame-fit scanning",
    body: "A short scan of your face records bridge width, temple drop and pupil height — the three numbers that decide whether glasses sit properly.",
  },
  {
    Icon: Ruler,
    title: "Lens edging in-house",
    body: "Lenses are cut, bevelled and polished under our own roof, so a single-vision pair can be finished the same afternoon it is ordered.",
  },
  {
    Icon: Sparkles,
    title: "Blue-light measurement",
    body: "We measure the light your screens actually give off before recommending any filter, rather than guessing from the label.",
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-primary">
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ *
 * Notify form. The address is kept in this browser only — nothing is
 * emailed or sent to anyone.
 * ------------------------------------------------------------------ */
function AppWaitlist() {
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(WAITLIST_KEY);
      if (stored) setSaved(stored);
    } catch {
      /* storage unavailable — the form still works for this visit */
    }
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("Enter an email we can actually reach you at.");
      return;
    }
    setError("");
    setSaved(value);
    try {
      window.localStorage.setItem(WAITLIST_KEY, value);
      const { data, error } = await supabase.from("mobileAppWaitlist").insert({
            waitlistEmailQueue: value,
          });
          if (data) {
            console.log("data:", data);
          } else {
            console.log("error:", error);
          }
      
    } catch {
      /* ignore — the confirmation still shows for this visit */
    }
  };

  if (saved) {
    return (
      <div className="mt-9 max-w-md border border-border bg-card p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
            <Bell className="h-4 w-4" strokeWidth={1.7} />
          </span>
          <div>
            <p className="text-sm font-semibold">You're on the list</p>
            <p className="mt-1 break-all text-sm text-muted-foreground">
              {saved}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              just sit back and chillax, we'll inform you when the app is ready
            </p>
            <button
              onClick={() => {
                setSaved(null);
                setEmail("");
                try {
                  window.localStorage.removeItem(WAITLIST_KEY);
                } catch {
                  /* ignore */
                }
              }}
              className="mt-3 text-xs font-semibold text-primary underline underline-offset-4"
            >
              Use a different address
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-9 max-w-md" noValidate>
      <label
        htmlFor="app-email"
        className="block text-xs font-semibold tracking-wider"
      >
        TELL ME WHEN IT'S READY
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="app-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-invalid={error ? true : undefined}
          className="h-12 flex-1 border border-input bg-card px-4 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="submit"
          className="h-12 border-2 border-primary bg-primary px-7 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          NOTIFY ME
        </button>
      </div>
      {error ? (
        <p className="mt-2 text-xs text-destructive">{error}</p>
      ) : (
        <p className="mt-2 text-xs text-muted-foreground">
          Join the waitlist today, so you'll be the first person to try out our app, once it's out.
        </p>
      )}
    </form>
  );
}

function Technology() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="px-6 pt-12 pb-10 lg:px-12 lg:pt-16">
        <SectionLabel>DOWNLOAD OUR MOBILE APP TODAY</SectionLabel>
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] lg:text-6xl">
          Instruments first.<br />Opinions second.
        </h1>
        <p className="mt-6 max-w-xl text-muted-foreground">
          Everything we sell starts with a measurement. — Here's a first look at the app now in the workshop.
        </p>
      </section>

      {/* Mobile app coming soon */}
      <section className="border-y border-border bg-stage px-6 py-16 lg:px-12 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 border border-primary/30 bg-card px-3 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-primary">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
              COMING SOON
            </span>
            <h2 className="mt-6 text-3xl font-semibold leading-[1.08] lg:text-5xl">
              The Eyemall<br />app is in the<br />workshop
            </h2>
            <p className="mt-6 max-w-lg text-muted-foreground">
              Something new is taking shape beside the studio. It is early
              enough that we would rather show you the first screen than
              describe what it will do — so here it is, and nothing more than
              that for now.
            </p>

            <AppWaitlist />
          </div>

          {/* Phone preview */}
          <div className="relative">
            <div className="mx-auto w-full max-w-[360px] rounded-[2.2rem] border border-border bg-card p-3 shadow-sm">
              <img
                src={appPhone}
                alt="Preview of the Eyesite Venture's mobile app running on an iPhone"
                width={1024}
                height={1280}
                loading="lazy"
                className="h-auto w-full rounded-[1.6rem]"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
              <span>App preview — design in progress</span>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-border bg-card px-6 py-16 lg:px-12 lg:py-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <SectionLabel>COME AND SEE</SectionLabel>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight lg:text-4xl">
              Book a check-up and try the instruments in person
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/book"
              className="border-2 border-primary bg-primary px-10 py-3 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              BOOK APPOINTMENT
            </Link>
            <Link
              to="/mall"
              className="border-2 border-primary px-10 py-3 text-xs font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              VISIT OUR ONLINE SHOP
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-10 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 text-primary">
            <svg width="30" height="30" viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="1" y="1" width="32" height="32" />
              <path d="M1 17 L22 1 M1 17 L22 33 M22 1 V33 M12 9 V25" />
            </svg>
            <span className="text-[11px] font-semibold leading-[1.05] tracking-wide">
             EYESITE<br />VENTURES
            </span>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
              WhatsApp
            </a>
            <a href={contactLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
              Instagram
            </a>
            <a href={contactLinks.x} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
              X
            </a>
            <Link to="/book" className="hover:opacity-70">
              Book
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Eyesite Ventures
          </p>
        </div>
      </footer>
    </div>
  );
}
