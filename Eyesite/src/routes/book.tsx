import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { CalendarCheck2, Eye, Glasses, Stethoscope, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { supabase } from "@/lib/supabaseClient";
import AdUnit from "./adUnit";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book an Appointment — Eyesite Ventures" },
      {
        name: "description",
        content: "Book an eye exam, frame fitting or consultation with Eyesite Ventures.",
      },
      { property: "og:title", content: "Book an Appointment — Eyesite Ventures" },
      {
        property: "og:description",
        content: "Book an eye exam, frame fitting or consultation with Eyesite Ventures.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Book,
});

const services = [
  {
    id: "Eye exam",
    label: "Eye exam",
    desc: "Full vision & eye health check",
    mins: 45,
    Icon: Eye,
  },
  {
    id: "Consultation",
    label: "Consultation",
    desc: "Talk through your eye concerns",
    mins: 30,
    Icon: Stethoscope,
  },
  {
    id: "Frame fitting",
    label: "Frame fitting",
    desc: "Find & adjust the perfect frame",
    mins: 30,
    Icon: Glasses,
  },
  {
    id: "Contact lenses",
    label: "Contact lenses",
    desc: "Fitting and trial lenses",
    mins: 40,
    Icon: Sparkles,
  },
];
const times = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];

const schema = z.object({
  service: z.string().min(1, "Choose a service"),
  date: z.string().min(1, "Pick a date"),
  time: z.string().min(1, "Pick a time"),
  name: z.string().trim().min(1, "Required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Enter a valid phone number"),
  notes: z.string().trim().max(500).optional(),
});
type Form = z.infer<typeof schema>;
const empty: Form = { service: "", date: "", time: "", name: "", email: "", phone: "", notes: "" };

function Book() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [ref, setRef] = useState("");
  const today = new Date().toISOString().slice(0, 10);
  const set = (k: keyof Form, v: string) => setForm({ ...form, [k]: v });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: typeof errors = {};
      r.error.issues.forEach((i) => {
        errs[i.path[0] as keyof Form] ??= i.message;
      });
      setErrors(errs);
      return;
    }
    setForm(r.data);
    setErrors({});
    const bookRef = "APT-" + Math.floor(100000 + Math.random() * 900000);
    setRef(bookRef);
    // console.log(
    //   "service:",
    //   form.service,
    //   "date:",
    //   form.date,
    //   "time:",
    //   form.time,
    //   "name:",
    //   form.name,
    //   "email:",
    //   form.email,
    //   "phone:",
    //   form.phone,
    //   "notes:",
    //   form.notes,
    //   "Booking Reference:",
    //   bookRef,
    // );

    const { data, error } = await supabase.from("appointments").insert({
      service: form.service,
      date: form.date,
      time: form.time,
      name: form.name,
      email: form.email,
      phone: form.phone,
      notes: form.notes,
    });
    if (data) {
      console.log("data:", data);
    } else {
      console.log("error:", error);
    }

    window.scrollTo(0, 0);
    console.log();
  };

  const svc = services.find((s) => s.id === form.service);
  const err = (k: keyof Form) =>
    errors[k] && <span className="mt-1 block text-xs text-destructive">{errors[k]}</span>;
  const input = (k: keyof Form) =>
    `w-full border bg-card px-4 py-3 text-sm outline-none focus:border-primary ${errors[k] ? "border-destructive" : "border-border"}`;

  if (ref) {
    const nice = new Date(form.date + "T00:00").toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    return (
      <div className="min-h-screen bg-background font-sans text-foreground">
        <SiteHeader />
        <div className="mx-auto max-w-lg px-6 py-20 text-center">
          <CalendarCheck2 className="mx-auto h-14 w-14" strokeWidth={1.3} />
          <h1 className="mt-6 text-4xl font-semibold">You're booked, {form.name.split(" ")[0]}!</h1>
          <p className="mt-3 text-muted-foreground">
            Booking reference <span className="font-semibold text-foreground">{ref}</span>
          </p>
          <div className="mt-8 space-y-3 bg-card p-6 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Service</span>
              <span className="font-semibold">{svc?.label}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date</span>
              <span className="font-semibold">{nice}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Time</span>
              <span className="font-semibold">
                {form.time} · {svc?.mins} min
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Contact</span>
              <span className="font-semibold">{form.email}</span>
            </div>
          </div>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/"
              className="border-2 border-primary px-8 py-3 text-xs font-semibold hover:bg-primary hover:text-primary-foreground"
            >
              BACK HOME
            </Link>
            <button
              onClick={() => {
                setRef("");
                setForm(empty);
              }}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Book another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />
      <AdUnit adClient="ca-pub-6968765312573401" adSlot="9838705764" />
      <section className="px-6 pt-12 pb-8 lg:px-12">
        <p className="mb-2 text-xs font-semibold tracking-wider">BOOK A VISIT</p>
        <h1 className="text-4xl font-semibold lg:text-5xl">Book an appointment</h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Choose a service, pick a time that suits you, and we'll see you in store.
        </p>
      </section>
      <form onSubmit={submit} noValidate className="max-w-4xl space-y-10 px-6 pb-20 lg:px-12">
        <fieldset>
          <legend className="mb-4 text-xs font-semibold uppercase tracking-wider">
            1. Service
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map(({ id, label, desc, mins, Icon }) => (
              <button
                type="button"
                key={id}
                onClick={() => set("service", id)}
                className={`flex items-start gap-4 border bg-card p-5 text-left transition-colors ${form.service === id ? "border-primary bg-secondary" : "border-border hover:border-primary/50"}`}
              >
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" strokeWidth={1.4} />
                <span>
                  <span className="block text-sm font-semibold">{label}</span>
                  <span className="block text-xs text-muted-foreground">
                    {desc} · {mins} min
                  </span>
                </span>
              </button>
            ))}
          </div>
          {err("service")}
        </fieldset>

        <fieldset>
          <legend className="mb-4 text-xs font-semibold uppercase tracking-wider">
            2. Date & time
          </legend>
          <label className="block max-w-xs">
            <span className="mb-1 block text-xs text-muted-foreground">Date</span>
            <input
              type="date"
              min={today}
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
              className={input("date")}
            />
            {err("date")}
          </label>
          <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {times.map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => set("time", t)}
                className={`border py-2 text-xs font-semibold ${form.time === t ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/50"}`}
              >
                {t}
              </button>
            ))}
          </div>
          {err("time")}
        </fieldset>

        <fieldset>
          <legend className="mb-4 text-xs font-semibold uppercase tracking-wider">
            3. Your details
          </legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="sm:col-span-2">
              <span className="mb-1 block text-xs text-muted-foreground">Full name</span>
              <input
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                className={input("name")}
              />
              {err("name")}
            </label>
            <label>
              <span className="mb-1 block text-xs text-muted-foreground">Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                className={input("email")}
              />
              {err("email")}
            </label>
            <label>
              <span className="mb-1 block text-xs text-muted-foreground">Phone</span>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                className={input("phone")}
              />
              {err("phone")}
            </label>
            <label className="sm:col-span-2">
              <span className="mb-1 block text-xs text-muted-foreground">Notes (optional)</span>
              <textarea
                rows={3}
                maxLength={500}
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
                className={input("notes")}
              />
            </label>
          </div>
        </fieldset>

        <button
          type="submit"
          className="bg-primary px-10 py-4 text-xs font-semibold text-primary-foreground hover:opacity-90"
        >
          CONFIRM BOOKING
        </button>
      </form>
      <AdUnit adClient="ca-pub-6968765312573401" adSlot="9838705764" />
    </div>
  );
}
