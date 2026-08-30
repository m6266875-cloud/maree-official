import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { api, formatPrice } from "../api";
import { ArrowRightIcon, CashIcon, TruckIcon, WhatsAppIcon } from "../components/icons";
import { EASE, EmptyState, Page, Reveal } from "../components/ui";

const CheckMark = () => (
  <motion.svg
    viewBox="0 0 96 96"
    className="h-24 w-24"
    initial="hidden"
    animate="visible"
    aria-hidden="true"
  >
    <motion.circle
      cx="48"
      cy="48"
      r="42"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1 } }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="text-taupe"
    />
    <motion.path
      d="M32 49.5 43.5 61 65 37"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1 } }}
      transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
      className="text-espresso"
    />
  </motion.svg>
);

export default function OrderConfirmation() {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);
  const [status, setStatus] = useState(order ? "ready" : "loading");

  useEffect(() => {
    if (order) return undefined;
    let on = true;
    api
      .getOrder(id)
      .then((d) => {
        if (!on) return;
        setOrder(d.order);
        setStatus("ready");
      })
      .catch(() => {
        if (!on) return;
        try {
          const raw = sessionStorage.getItem("maree-last-order");
          const cached = raw ? JSON.parse(raw) : null;
          if (cached && cached.id === id) {
            setOrder(cached);
            setStatus("ready");
          } else {
            setStatus("error");
          }
        } catch {
          setStatus("error");
        }
      });
    return () => {
      on = false;
    };
  }, [id, order]);

  if (status === "error" && !order) {
    return (
      <Page>
        <div className="mx-auto max-w-2xl px-4 py-24">
          <EmptyState
            title="We couldn't find that order"
            text="If you just placed an order, it may take a moment to appear. Or reach us on WhatsApp and we'll sort it instantly."
          >
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/shop"
                className="rounded-full bg-ink px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-cream transition hover:bg-coffee"
              >
                Continue shopping
              </Link>
              <Link
                to="/help"
                className="rounded-full border border-ink/20 px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition hover:border-ink"
              >
                Contact us
              </Link>
            </div>
          </EmptyState>
        </div>
      </Page>
    );
  }

  if (status === "loading" || !order) {
    return (
      <Page>
        <div className="mx-auto max-w-2xl animate-pulse space-y-6 px-4 py-24 text-center">
          <div className="mx-auto h-24 w-24 rounded-full bg-sand/70" />
          <div className="mx-auto h-8 w-2/3 rounded-full bg-sand/70" />
          <div className="mx-auto h-4 w-1/2 rounded-full bg-sand/60" />
        </div>
      </Page>
    );
  }

  const firstName = order.customer.name.split(" ")[0];
  const placedDate = new Date(order.placedAt).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Page>
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        {/* hero */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mx-auto w-fit text-taupe"
          >
            <CheckMark />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            className="mt-6 font-display text-4xl text-ink sm:text-5xl"
          >
            Shukriya, {firstName}! <span className="italic text-coffee">Your order is in.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
            className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ink/60"
          >
            We’ve received your order and it will be packed with love. We’ll call
            you to confirm before it ships.
          </motion.p>
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-6 py-2.5 text-sm font-medium text-ink"
          >
            Order <span className="font-display text-coffee">{order.id}</span>
            <span className="text-ink/35">·</span>
            <span className="text-ink/60">{placedDate}</span>
          </motion.span>
        </div>

        {/* items */}
        <Reveal delay={0.15}>
          <section className="mt-12 rounded-[2rem] bg-white/60 p-7 shadow-card ring-1 ring-ink/5 sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-ink">Your pieces</h2>
              <span className="rounded-full bg-sand px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso">
                {order.status}
              </span>
            </div>
            <ul className="mt-5 divide-y divide-ink/8">
              {order.items.map((item) => (
                <li key={`${item.productId}-${item.size}`} className="flex items-center gap-4 py-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-[52px] rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/product/${item.productId}`}
                      className="block truncate font-display text-[17px] text-ink transition hover:text-coffee"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-ink/50">
                      Size {item.size} · Qty {item.qty}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-espresso">
                    {formatPrice(item.lineTotal)}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-2.5 border-t border-ink/10 pt-5 text-sm">
              <div className="flex justify-between text-ink/65">
                <dt>Subtotal</dt>
                <dd>{formatPrice(order.pricing.subtotal)}</dd>
              </div>
              <div className="flex justify-between text-ink/65">
                <dt>Delivery</dt>
                <dd className={order.pricing.delivery === 0 ? "font-medium text-coffee" : ""}>
                  {order.pricing.delivery === 0 ? "FREE" : formatPrice(order.pricing.delivery)}
                </dd>
              </div>
              <div className="flex justify-between pt-2 text-base">
                <dt className="font-medium text-ink">Total (PKR)</dt>
                <dd className="font-display text-xl text-espresso">
                  {formatPrice(order.pricing.total)}
                </dd>
              </div>
            </dl>
          </section>
        </Reveal>

        {/* delivery + payment */}
        <Reveal delay={0.2}>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <section className="rounded-[2rem] bg-white/60 p-7 shadow-card ring-1 ring-ink/5">
              <h3 className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.22em] text-ink">
                <TruckIcon className="h-[18px] w-[18px] text-coffee" />
                Delivering to
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                {order.customer.name}
                <br />
                {order.customer.address}
                <br />
                {order.customer.city}
                {order.customer.postalCode ? ` · ${order.customer.postalCode}` : ""}
              </p>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-sand/70 px-4 py-2 text-xs text-espresso">
                ✦ Arrives in {order.deliveryEstimate}
              </p>
            </section>
            <section className="rounded-[2rem] bg-white/60 p-7 shadow-card ring-1 ring-ink/5">
              <h3 className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.22em] text-ink">
                <CashIcon className="h-[18px] w-[18px] text-coffee" />
                Payment
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                {order.paymentMethod} — keep {formatPrice(order.pricing.total)} ready when we arrive.
              </p>
              <p className="mt-3 text-xs text-ink/50">
                A confirmation has been sent to {order.customer.email}.
              </p>
            </section>
          </div>
        </Reveal>

        {/* actions */}
        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/shop"
              className="group inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-ink px-8 text-[12px] font-semibold uppercase tracking-[0.2em] text-cream shadow transition-all duration-300 hover:bg-coffee sm:w-auto"
            >
              Continue shopping
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full border border-ink/20 px-8 text-[12px] font-semibold uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:border-coffee hover:text-coffee sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Track on WhatsApp
            </a>
          </div>
          <p className="mt-8 text-center font-display text-sm italic text-ink/40">
            “Spin in Style” — and thank you for choosing Maree. ✦
          </p>
        </Reveal>
      </div>
    </Page>
  );
}
