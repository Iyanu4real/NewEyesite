import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Eye, Flame, BadgeCheck, Leaf, Microscope, Ruler, Sparkles, Timer } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { contactLinks } from "@/lib/contact";
import eyeImg from "@/assets/eye.jpg";
import heroImg from "@/assets/ceo.webp";
import logo from "@/assets/logo.webp";
import AdUnit from "./adUnit";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Eyesite - Your Trusted Eye Store in Warri, Delta State" },
      {
        name: "description",
        content:
          "Eyesite is Nigeria's most trusted store for quality eye products. Visit us today or Order online.",
      },
      { property: "og:title", content: "About Eyesite Ventures" },
      {
        property: "og:description",
        content:
          "Our history, the craft behind every frame, and the eye facts that surprise most people.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

const lead = {
  photo: heroImg,
  name: "Dr. Adetunji Adenuga",
  role: "Chief Optician & Founder",
  credentials: "OD, FAAO — licensed optician, over 25 years in practice",
  specialties: ["Contact lens fitting", "Myopia management", "Paediatric eye care"],
  bio: "Runs every eye exam himself and refuses to hand over a prescription the patient cannot explain back to him.",
  };

const stats = [
  { value: "2011", label: "Year founded" },
  { value: "41,000+", label: "Eyes examined" },
  { value: "3", label: "Studios" },
  { value: "98%", label: "Would send a friend" },
];

const timeline = [
  {
    year: "2011",
    title: "Two rooms and one lens meter",
    body: "Eyesite Ventures opened as a single-room practice: one optometrist, one second-hand lens meter, and a promise to explain every choice to every patient.",
  },
  {
    year: "2014",
    title: "Our own lens lab",
    body: "Instead of sending prescriptions away, we brought lens edging in-house — so a single-vision pair could be finished the same afternoon it was ordered.",
  },
  {
    year: "2017",
    title: "The recycled acetate switch",
    body: "Every new acetate frame moved to a bio-based, recycled-material sheet, and old frames started coming back to us instead of to a landfill.",
  },
  {
    year: "2020",
    title: "Care for screen workers",
    body: "Remote work tripled screen hours overnight. We built a blue-light and dry-eye clinic into the practice, and taught the 20-20-20 rule to everyone who walked in.",
  },
  {
    year: "2023",
    title: "The frame workshop",
    body: "We began designing and assembling frames under our own roof, with hand-polishing drums that run for three days on a single batch.",
  },
  {
    year: "Today",
    title: "Three studios, one habit",
    body: "The habit from room one never changed: measure first, explain second, sell last. Most visitors leave knowing more about their own eyes than when they came in.",
  },
];

const craft = [
  {
    Icon: Ruler,
    step: "01",
    title: "Face is measured, not guessed",
    body: "Pupillary distance, frame width, bridge height and vertex distance are recorded for every fitting. Two people with the same prescription rarely need the same frame.",
  },
  {
    Icon: Flame,
    step: "02",
    title: "Acetate rests for days",
    body: "Cut frames sit in a polishing drum with beechwood chips for up to three days before a hinge is ever fitted. It is what makes the shine last.",
  },
  {
    Icon: Microscope,
    step: "03",
    title: "Lenses are checked twice",
    body: "Each finished lens is verified against the prescription on a focimeter, then again by eye for coatings, centration and scratches before it is boxed.",
  },
  {
    Icon: Timer,
    step: "04",
    title: "Adjusted while you wear them",
    body: "Temples are heated and bent on your face, not on a stand. A frame that fits on a display can still sit badly on you.",
  },
];

const facts = [
  {
    Icon: Eye,
    fact: "Your eyes focus around 100,000 times a day",
    detail:
      "Roughly 10,000 of those focus pulls happen while you are reading or looking at a screen — the reason your eyes can feel tired without ever leaving the chair.",
  },
  {
    Icon: Sparkles,
    fact: "The cornea has no blood vessels",
    detail:
      "It is the only transparent tissue in the body, and it breathes oxygen straight from the air. That is why contact lenses need to let oxygen through.",
  },
  {
    Icon: Award,
    fact: "20/20 is not perfect vision",
    detail:
      "It only means you see at 20 feet what a standard eye sees at 20 feet. Many people test better than 20/20.",
  },
  {
    Icon: Timer,
    fact: "You blink about 15–20 times a minute",
    detail:
      "Staring at a screen cuts that rate in half, which is the main cause of dry, gritty eyes at the end of a working day.",
  },
  {
    Icon: Leaf,
    fact: "Frames can be recycled, not binned",
    detail:
      "Acetate and metal frames are both recoverable. Bring any old pair to a studio and we pass it to a recycling partner instead of the bin.",
  },
  {
    Icon: Microscope,
    fact: "Blue light is not the whole story",
    detail:
      "High-energy visible light sits around 400–490 nanometres. Filtering it helps contrast and comfort, but the bigger win is simply looking away more often.",
  },
];

const values = [
  {
    title: "Explain everything",
    body: "No prescription leaves this studio without the patient knowing what it means and why the lens was chosen.",
  },
  {
    title: "Build things to last",
    body: "Reinforced hinges, replaceable nose pads and a free lifetime adjustment on every frame we sell.",
  },
  {
    title: "Leave less behind",
    body: "Recycled acetate, case-free packaging on request, and a take-back program for old frames and lenses.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-xs font-semibold tracking-wider">{children}</p>;
}

function About() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="grid gap-10 px-6 pt-12 pb-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:px-12 lg:pt-16">
        <div>
          <SectionLabel>OUR STORY</SectionLabel>
          <h1 className="text-4xl font-semibold leading-[1.08] lg:text-6xl">
            We started with
            <br />
            one lens meter
            <br />
            and one question
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground">
            The question was simple: why do so many people walk out of an optician with glasses they
            never quite understand? Fifteen years later, Eyesite Ventures is still built around
            answering it — measure first, explain second, sell last.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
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
              SHOP COLLECTION
            </Link>
          </div>
        </div>
        <div className="relative">
          <img
            src={eyeImg}
            alt="Close-up of a human eye"
            width={816}
            height={816}
            className="aspect-square w-full object-cover"
          />
          <div className="absolute -bottom-6 -left-6 hidden w-40 bg-primary p-5 text-primary-foreground lg:block">
            <span className="block text-3xl font-semibold">15</span>
            <span className="text-[11px] tracking-wider">YEARS OF CARE</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 border-y border-border bg-card lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="border-border px-6 py-8 text-center lg:border-r lg:last:border-r-0"
          >
            <span className="block text-3xl font-semibold lg:text-4xl">{s.value}</span>
            <span className="mt-1 block text-[11px] tracking-wider text-muted-foreground">
              {s.label.toUpperCase()}
            </span>
          </div>
        ))}
      </section>

      {/* Timeline */}
      <section className="px-6 py-16 lg:px-12 lg:py-24">
        <SectionLabel>HISTORY</SectionLabel>
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight lg:text-4xl">
          How a single-room practice became three studios
        </h2>
        <ol className="mt-12 space-y-0">
          {timeline.map((t, i) => (
            <li
              key={t.year}
              className="grid gap-3 border-t border-border py-8 last:border-b lg:grid-cols-[140px_1fr_1.2fr] lg:gap-10"
            >
              <span className="text-sm font-semibold text-primary">{t.year}</span>
              <h3 className="text-lg font-semibold leading-snug">{t.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{t.body}</p>
              <span className="sr-only">
                Milestone {i + 1} of {timeline.length}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Craft */}
      <section className="bg-secondary px-6 py-16 lg:px-12 lg:py-24">
        <SectionLabel>THE CRAFT</SectionLabel>
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight lg:text-4xl">
          Four things that happen before a frame reaches your face
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {craft.map(({ Icon, step, title, body }) => (
            <div key={step} className="flex flex-col bg-card p-7">
              <div className="flex items-center justify-between">
                <Icon className="h-7 w-7 text-primary" strokeWidth={1.3} />
                <span className="text-xs font-semibold tracking-wider text-muted-foreground">
                  {step}
                </span>
              </div>
              <h3 className="mt-6 text-base font-semibold leading-snug">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="px-6 py-16 lg:px-12 lg:py-24">
        <SectionLabel>THE PERSON</SectionLabel>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight lg:text-4xl">
            The person who will care for your eyes
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Every appointment is named. You will know exactly who is examining you
            before you sit down.</p>
        </div>
        <article className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-[minmax(0,340px)_1fr]">
          <div className="relative min-h-[320px]">
            <img
              src={lead.photo}
              alt={`${lead.name}, ${lead.role}`}
              width={800}
              height={1008}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col bg-background p-7 lg:p-10">
            <h3 className="text-xl font-semibold leading-snug lg:text-2xl">
              {lead.name}
            </h3>
            <p className="mt-2 text-[11px] font-semibold tracking-wider text-primary">
              {lead.role.toUpperCase()}
            </p>
            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <BadgeCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                strokeWidth={1.5}
              />
              <span>{lead.credentials}</span>
            </p>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {lead.specialties.map((s) => (
                <li
                  key={s}
                  className="border border-border px-2 py-1 text-[11px] tracking-wide"
                >
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
              {lead.bio}
            </p>
          </div>
        </article>
      </section>

      {/* Fascinating facts */}
      <section className="px-6 py-16 lg:px-12 lg:py-24">
        <SectionLabel>GOOD TO KNOW</SectionLabel>
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight lg:text-4xl">
          Six things about eyes that surprise most people
        </h2>
        <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(({ Icon, fact, detail }) => (
            <article key={fact} className="flex flex-col bg-background p-7">
              <Icon className="h-6 w-6 text-primary" strokeWidth={1.4} />
              <h3 className="mt-5 text-base font-semibold leading-snug">{fact}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border bg-card px-6 py-16 lg:px-12 lg:py-24">
        <SectionLabel>WHAT WE HOLD TO</SectionLabel>
        <div className="grid gap-10 lg:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.title} className="lg:px-2">
              <span className="text-xs font-semibold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl font-semibold">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing image + CTA */}
      <section className="grid gap-10 px-6 py-16 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-12 lg:py-24">
        <img
          src={heroImg}
          alt="Smiling woman wearing round glasses"
          width={1024}
          height={1280}
          className="mx-auto max-h-[520px] w-auto object-contain mix-blend-multiply [mask-image:radial-gradient(ellipse_70%_75%_at_50%_55%,black_60%,transparent_100%)]"
        />
        <div>
          <SectionLabel>COME AND SEE</SectionLabel>
          <h2 className="text-3xl font-semibold leading-tight lg:text-5xl">
            Book a check-up
            <br />
            and we'll show you
            <br />
            the rest
          </h2>
          <p className="mt-6 max-w-lg text-muted-foreground">
            An eye exam takes 45 minutes and ends with you understanding your own vision a little
            better. No pressure, no upsell, and a free adjustment on any frame you already own.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/book"
              className="border-2 border-primary bg-primary px-10 py-3 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              BOOK APPOINTMENT
            </Link>
            <Link
              to="/cart"
              className="border-2 border-primary px-10 py-3 text-xs font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              VIEW CART
            </Link>
          </div>
        </div>
      </section>
      <AdUnit adClient="ca-pub-6968765312573401" adSlot="9838705764" />
      {/* Footer */}
      <footer className="border-t border-border px-6 py-10 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 text-primary">
            <img src={logo} alt="logo" width={34} height={34} w-auto="true" />
            <span className="text-[11px] font-semibold leading-[1.05] tracking-wide">
              EYESITE
              <br />
              VENTURES
            </span>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70"
            >
              WhatsApp
            </a>
            <a
              href={contactLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70"
            >
              Instagram
            </a>
            <a
              href={contactLinks.x}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70"
            >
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
