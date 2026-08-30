import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, formatPrice } from "../api";
import { useStore } from "../context/StoreContext";
import { ArrowRightIcon, CashIcon, CheckIcon } from "../components/icons";
import { EmptyState, Page, Reveal, Spinner } from "../components/ui";

const FIELDS = [
  { key: "fullName", label: "Full name", type: "text", placeholder: "Ayesha Khan", autoComplete: "name" },
  { key: "phone", label: "Phone number", type: "tel", placeholder: "0300 1234567", autoComplete: "tel" },
  { key: "email", label: "Email address", type: "email", placeholder: "you@example.com", autoComplete: "email" },
  { key: "address", label: "Complete address", type: "text", placeholder: "House 12, Street 4, DHA Phase 6", autoComplete: "street-address" },
  { key: "city", label: "City", type: "text", placeholder: "Lahore", autoComplete: "address-level2" },
  { key: "postalCode", label: "Postal code (optional)", type: "text", placeholder: "54810", autoComplete: "postal-code" },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, subtotal, delivery, total, clearCart, notify } = useStore();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <Page>
        <div className="mx-auto max-w-2xl px-4 py-24">
          <EmptyState
            title="Nothing to check out — yet"
            text="Your bag is empty. Add a piece or two and come back."
          >
            <Link
              to="/shop"
              className="rounded-full bg-ink px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-cream transition hover:bg-coffee"
            >
              Browse the collection
            </Link>
          </EmptyState>
        </div>
      </Page>
    );
  }

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (form.fullName.trim().length < 3) er.fullName = "Please enter your full name";
    if (!/^\+?\d[\d\s-]{9,14}$/.test(form.phone.trim()))
      er.phone = "Please enter a valid phone number (e.g. 0300 1234567)";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      er.email = "Please enter a valid email address";
    if (form.address.trim().length < 8) er.address = "Please enter your complete address";
    if (form.city.trim().length < 2) er.city = "Please enter your city";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) {
      notify("Please complete the highlighted fields");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        customer: {
          name: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          postalCode: form.postalCode.trim(),
        },
        items: cart.map((i) => ({ productId: i.productId, size: i.size, qty: i.qty })),
        paymentMethod: "cod",
      };
      const { order } = await api.placeOrder(payload);
      try {
        sessionStorage.setItem("maree-last-order", JSON.stringify(order));
      } catch {
        /* storage unavailable */
      }
      clearCart();
      navigate(`/order-confirmation/${order.id}`, { state: { order } });
    } catch (err) {
      notify(err.message || "We couldn't place your order. Please try again.");
      setSubmitting(false);
    }
  };

  const inputCls = (key) =>
    `w-full rounded-2xl border bg-cream-50/80 px-5 py-3.5 text-[15px] text-ink placeholder:text-ink/30 transition focus:outline-none ${
      errors[key]
        ? "border-coffee/70 ring-1 ring-coffee/40"
        : "border-ink/12 focus:border-coffee/60"
    }`;

  return (
    <Page>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-coffee">
          <span className="h-px w-8 bg-taupe/70" />
          Almost there
        </span>
        <h1 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Checkout</h1>

        <form onSubmit={placeOrder} className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px] lg:items-start">
          {/* form */}
          <div className="space-y-10">
            <Reveal>
              <section className="rounded-[2rem] bg-white/60 p-7 shadow-card ring-1 ring-ink/5 sm:p-8">
                <h2 className="flex items-center gap-3 font-display text-2xl text-ink">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-espresso font-body text-sm font-medium text-cream">1</span>
                  Delivery details
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {FIELDS.map((f) => (
                    <div key={f.key} className={f.key === "address" ? "sm:col-span-2" : ""}>
                      <label htmlFor={f.key} className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60">
                        {f.label}
                      </label>
                      <input
                        id={f.key}
                        type={f.type}
                        value={form[f.key]}
                        onChange={set(f.key)}
                        placeholder={f.placeholder}
                        autoComplete={f.autoComplete}
                        className={inputCls(f.key)}
                      />
                      {errors[f.key] && (
                        <p className="mt-1.5 text-xs text-coffee">{errors[f.key]}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>

            <Reveal delay={0.08}>
              <section className="rounded-[2rem] bg-white/60 p-7 shadow-card ring-1 ring-ink/5 sm:p-8">
                <h2 className="flex items-center gap-3 font-display text-2xl text-ink">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-espresso font-body text-sm font-medium text-cream">2</span>
                  Payment
                </h2>
                <label className="mt-5 flex cursor-pointer items-center gap-4 rounded-2xl border border-ink/70 bg-cream-50 p-5 transition hover:bg-cream-100">
                  <input type="radio" checked readOnly className="sr-only" />
                  <span className="relative grid h-5 w-5 place-items-center rounded-full border-2 border-coffee">
                    <span className="h-2.5 w-2.5 rounded-full bg-coffee" />
                  </span>
                  <CashIcon className="h-6 w-6 text-coffee" />
                  <span className="flex-1">
                    <span className="block font-medium text-ink">Cash on Delivery</span>
                    <span className="block text-xs text-ink/55">
                      Pay in cash when your order arrives at your door
                    </span>
                  </span>
                  <CheckIcon className="h-5 w-5 text-coffee" />
                </label>
              </section>
            </Reveal>
          </div>

          {/* summary */}
          <Reveal delay={0.12} className="lg:sticky lg:top-28">
            <aside className="rounded-[2rem] bg-white/60 p-7 shadow-card ring-1 ring-ink/5">
              <h2 className="font-display text-2xl text-ink">Order Summary</h2>
              <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <li key={item.key} className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-[52px] rounded-xl object-cover"
                      />
                      <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[10px] font-semibold text-cream">
                        {item.qty}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">{item.name}</p>
                      <p className="text-xs text-ink/50">Size {item.size}</p>
                    </div>
                    <span className="text-sm font-medium text-espresso">
                      {formatPrice(item.price * item.qty)}
                    </span>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 space-y-3 border-t border-ink/10 pt-5 text-sm">
                <div className="flex justify-between text-ink/70">
                  <dt>Subtotal</dt>
                  <dd className="font-medium text-ink">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-ink/70">
                  <dt>Delivery</dt>
                  <dd className={`font-medium ${delivery === 0 ? "text-coffee" : "text-ink"}`}>
                    {delivery === 0 ? "FREE" : formatPrice(delivery)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-ink/10 pt-4 text-base">
                  <dt className="font-medium text-ink">Total</dt>
                  <dd className="font-display text-xl text-espresso">{formatPrice(total)}</dd>
                </div>
              </dl>
              <button
                type="submit"
                disabled={submitting}
                className="group mt-6 flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-ink text-[12px] font-semibold uppercase tracking-[0.2em] text-cream shadow transition-all duration-300 hover:bg-coffee disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Spinner className="h-4 w-4" /> Placing your order…
                  </>
                ) : (
                  <>
                    Place Order
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>
              <p className="mt-4 text-center text-[11px] uppercase tracking-[0.18em] text-ink/40">
                ✦ Cash on delivery · 3–5 working days
              </p>
            </aside>
          </Reveal>
        </form>
      </div>
    </Page>
  );
}
