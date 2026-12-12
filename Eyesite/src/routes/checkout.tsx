import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useEffect, useState } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { useCart } from "@/lib/cart";
import { getProduct } from "@/lib/products";
import { supabase } from "@/lib/supabaseClient.js";
//import { PaystackButton } from "react-paystack";
import type { PaystackProps } from "react-paystack/dist/types";
import axios from 'axios';

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Eyesite Ventures" },
      { name: "description", content: "Enter your details and review your eyewear order." },
      { property: "og:title", content: "Checkout — Eyesite Ventures" },
      { property: "og:description", content: "Enter your details and review your eyewear order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Checkout,
});

const schema = z.object({
  firstName: z.string().trim().min(1, "Required").max(50),
  lastName: z.string().trim().min(1, "Required").max(50),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Enter a valid phone number"),
  address: z.string().trim().min(3, "Required").max(200),
  city: z.string().trim().min(1, "Required").max(100),
  state: z.string().trim().min(1, "Required").max(100),
  postal: z.string().trim().min(2, "Required").max(20),
  country: z.string().trim().min(1, "Required").max(100),
});
type Form = z.infer<typeof schema>;
const empty: Form = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  postal: "",
  country: "",
};

const shippingOptions = [
  { id: "standard", label: "Standard (5–7 days)", price: 0 },
  { id: "express", label: "Express (2–3 days)", price: 3500 },
];

const fields: {
  k: keyof Form;
  label: string;
  type?: string;
  span?: boolean;
  group: "Contact" | "Shipping";
}[] = [
  { k: "firstName", label: "First name", group: "Contact" },
  { k: "lastName", label: "Last name", group: "Contact" },
  { k: "email", label: "Email", type: "email", group: "Contact" },
  { k: "phone", label: "Phone", type: "tel", group: "Contact" },
  { k: "address", label: "Street address", span: true, group: "Shipping" },
  { k: "city", label: "City", group: "Shipping" },
  { k: "state", label: "State / Region", group: "Shipping" },
  { k: "postal", label: "Postal code", group: "Shipping" },
  { k: "country", label: "Country", group: "Shipping" },
];

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />
      {children}
    </div>
  );
}

function Checkout() {

const [PaystackBtn, setPaystackBtn] = useState<any>(null);

  useEffect(() => {
    // Dynamically import react-paystack only in the browser
    import('react-paystack').then((mod) => {
      setPaystackBtn(() => mod.PaystackButton);
    });
  }, []);

  const { items, clear } = useCart();
  const [step, setStep] = useState<"details" | "review" | "done">("details");
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [ship, setShip] = useState("standard");
  const [orderNo, setOrderNo] = useState("");
  const rows = items.flatMap((i) => {
    const p = getProduct(i.id);
    return p ? [{ ...i, p }] : [];
  });
  const subtotal = rows.reduce((s, r) => s + r.p.price * r.qty, 0);
  const shipping = shippingOptions.find((o) => o.id === ship)!;
  const total = subtotal + shipping.price;
  const publicKey = "pk_test_da2391ba091ea9e94a8ad4889100007d253b6705"; // Replace with your Paystack Public Key
  const amount = total * 100;
  const email = form.email;
  const phone = form.phone;
  const name = form.firstName;

  const componentProps: PaystackProps = {
    email,
    amount,
    publicKey,
    metadata: {
      custom_fields: [
        {
          display_name: "Customer Name",
          variable_name: "customer_name",
          value: name,
        },
        {
          display_name: "Phone Number",
          variable_name: "phone_number",
          value: phone,
        },
      ],
    },
  };

  const handleSuccess = async (reference: {
    reference: string;
    // status: string;
    // message: string;
    // transaction: string;
  }) => {
     try {
      // 1. Send the reference to YOUR backend server
      const response = await axios.post('http://localhost:5000/api/verify-payment', { 
        reference: reference.reference 
      });
      
      // 2. Handle the successful verification response from your backend
      if (response.data.status === 'success') {
        alert('Payment verified successfully!');
        console.log('Paystack Data:', response.data);
        place();
      } else {
        alert('Payment verification failed.');
      }
    } 
    catch (error) {
      console.error("Error verifying payment:", error);
      alert("An error occurred while verifying your payment.");
    } // Send the reference to your backend to verify the transaction
  };

  const handleClose = () => {
    alert("Wait! You need to complete the payment.");
  };

  const next = (e: React.FormEvent) => {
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
    setStep("review");
    window.scrollTo(0, 0);
  };

  const place = async () => {
    const realOrderNo = "OLI-" + Math.floor(100000 + Math.random() * 900000);
    setOrderNo(realOrderNo);

    clear();
    setStep("done");
    window.scrollTo(0, 0);

    try {
      const { data: res1, error: err1 } = await supabase.from("clients").insert([
        {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          state: form.state,
          postal: form.postal,
          country: form.country,
          orderNo: realOrderNo,
        },
      ]);
      if (err1) throw err1;
      rows.forEach(async (item) => {
        const mulQtyPrice = item.p.price * item.qty;
        const { error: err2 } = await supabase.from("orders").insert([
          {
            orderNumber: realOrderNo,
            itemName: item.id,
            preferredLens: item.lens,
            qtyOrdered: item.qty,
            price: mulQtyPrice,
            preferredColour: item.p.color,
            totalCartOrders: rows.length,
            totalCartPrice: total,
          },
        ]);
        if (err2) throw err2;
      });
    } catch (err) {
      console.log("failed", err);
    }
  };

  if (step === "done")
    return (
      <Shell>
        <div className="mx-auto max-w-lg px-6 py-24 text-center">
          <CheckCircle2 className="mx-auto h-14 w-14" strokeWidth={1.3} />
          <h1 className="mt-6 text-4xl font-semibold">Thank you, {form.firstName}!</h1>
          <p className="mt-3 text-muted-foreground">
            Your order <span className="font-semibold text-foreground">{orderNo}</span> has been
            placed. A confirmation will be sent to {form.email}.
          </p>
          <Link
            to="/mall"
            className="mt-8 inline-block border-2 border-primary px-8 py-3 text-xs font-semibold hover:bg-primary hover:text-primary-foreground"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </Shell>
    );

  if (rows.length === 0)
    return (
      <Shell>
        <div className="px-6 py-20 lg:px-12">
          <p className="mb-6 text-muted-foreground">
            Your cart is empty — add a frame before checking out.
          </p>
          <Link
            to="/mall"
            className="inline-block border-2 border-primary px-8 py-3 text-xs font-semibold hover:bg-primary hover:text-primary-foreground"
          >
            BROWSE FRAMES
          </Link>
        </div>
      </Shell>
    );

  const Summary = (
    <aside className="h-fit bg-card p-6">
      <h2 className="mb-5 text-lg font-semibold">Order summary</h2>
      <ul className="space-y-4">
        {rows.map((r) => (
          <li key={r.id + r.lens} className="flex items-center gap-3">
            <img
              src={r.p.image}
              alt={r.p.name}
              width={816}
              height={816}
              loading="lazy"
              className="h-14 w-14 bg-muted object-cover"
            />
            <div className="flex-1 text-sm">
              <p className="font-semibold">
                {r.p.name} × {r.qty}
              </p>
              <p className="text-xs text-muted-foreground">{r.lens} lenses</p>
            </div>
            <span className="text-sm font-semibold">₦{r.p.price * r.qty}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₦{subtotal}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>{shipping.price ? `₦${shipping.price}` : "Free"}</span>
        </div>
      </div>
      <div className="mt-4 flex justify-between border-t border-border pt-4 text-lg font-semibold">
        <span>Total</span>
        <span data-testid="total">₦{total}</span>
      </div>
    </aside>
  );

  return (
    <Shell>
      <section className="px-6 pt-12 pb-8 lg:px-12">
        <p className="mb-2 text-xs font-semibold tracking-wider">
          STEP {step === "details" ? 1 : 2} OF 2
        </p>
        <h1 className="text-4xl font-semibold lg:text-5xl">
          {step === "details" ? "Your details" : "Review order"}
        </h1>
      </section>
      <div className="grid gap-10 px-6 pb-20 lg:grid-cols-[1fr_360px] lg:px-12">
        {step === "details" ? (
          <form onSubmit={next} noValidate className="space-y-10">
            {(["Contact", "Shipping"] as const).map((g) => (
              <fieldset key={g}>
                <legend className="mb-4 text-xs font-semibold uppercase tracking-wider">
                  {g} details
                </legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  {fields
                    .filter((f) => f.group === g)
                    .map((f) => (
                      <label key={f.k} className={f.span ? "sm:col-span-2" : ""}>
                        <span className="mb-1 block text-xs text-muted-foreground">{f.label}</span>
                        <input
                          type={f.type ?? "text"}
                          name={f.k}
                          value={form[f.k]}
                          onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                          className={`w-full border bg-card px-4 py-3 text-sm outline-none focus:border-primary ${errors[f.k] ? "border-destructive" : "border-border"}`}
                        />
                        {errors[f.k] && (
                          <span className="mt-1 block text-xs text-destructive">{errors[f.k]}</span>
                        )}
                      </label>
                    ))}
                </div>
              </fieldset>
            ))}
            <fieldset>
              <legend className="mb-4 text-xs font-semibold uppercase tracking-wider">
                Delivery
              </legend>
              <div className="space-y-2">
                {shippingOptions.map((o) => (
                  <label
                    key={o.id}
                    className={`flex cursor-pointer items-center justify-between border bg-card px-4 py-3 text-sm ${ship === o.id ? "border-primary" : "border-border"}`}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="ship"
                        checked={ship === o.id}
                        onChange={() => setShip(o.id)}
                        className="accent-primary"
                      />
                      {o.label}
                    </span>
                    <span className="font-semibold">{o.price ? `₦${o.price}` : "Free"}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="flex items-center gap-6">
              <button
                type="submit"
                className="bg-primary px-10 py-4 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                CONTINUE TO REVIEW
              </button>
              <Link to="/cart" className="text-xs text-muted-foreground hover:text-foreground">
                Back to cart
              </Link>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-card p-6 text-sm">
                <h3 className="mb-3 text-xs font-semibold tracking-wider">CONTACT</h3>
                <p>
                  {form.firstName} {form.lastName}
                </p>
                <p className="text-muted-foreground">{form.email}</p>
                <p className="text-muted-foreground">{form.phone}</p>
              </div>
              <div className="bg-card p-6 text-sm">
                <h3 className="mb-3 text-xs font-semibold tracking-wider">SHIP TO</h3>
                <p>{form.address}</p>
                <p className="text-muted-foreground">
                  {form.city}, {form.state} {form.postal}
                </p>
                <p className="text-muted-foreground">{form.country}</p>
                <p className="mt-2 text-xs">{shipping.label}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              {/* <button
                onClick={place}
                className="bg-primary px-10 py-4 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                PLACE ORDER · ₦{total}
              </button> */}
              {/* <PaystackButton
                className="bg-primary px-10 py-4 text-xs font-semibold text-primary-foreground hover:opacity-90"
                {...componentProps}
                onSuccess={handleSuccess}
                onClose={handleClose}
                text={"PLACE ORDER · ₦" + total}
              /> */}
                 {PaystackBtn ? (
        <PaystackBtn
          className="bg-primary px-10 py-4 text-xs font-semibold text-primary-foreground hover:opac"
          {...componentProps}
          onSuccess={handleSuccess}
          onClose={handleClose}
          text={`PLACE ORDER • ₦${total}`}
        />
      ) : (
        <button
          disabled
          className="bg-primary px-10 py-4 text-xs font-semibold text-primary-foreground opacity-50"
        >
          LOADING PAYMENT...
        </button>
      )}

              <button
                onClick={() => setStep("details")}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Edit details
              </button>
            </div>
          </div>
        )}
        {Summary}
      </div>
    </Shell>
  );
}
