import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, formatPrice, FREE_DELIVERY_THRESHOLD } from "../api";
import ProductCard from "../components/ProductCard";
import { useStore } from "../context/StoreContext";
import { ArrowRightIcon, BagIcon, TrashIcon } from "../components/icons";
import { EmptyState, Page, ProductCardSkeleton, Reveal } from "../components/ui";

export default function CartPage() {
  const {
    cart,
    updateQty,
    removeItem,
    clearCart,
    subtotal,
    delivery,
    total,
    freeDeliveryGap,
  } = useStore();

  const [confirmClear, setConfirmClear] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(true);

  useEffect(() => {
    let on = true;
    api
      .getProducts({ tag: "bestseller", limit: 4, sort: "rating" })
      .then((d) => on && setSuggestions(d.products))
      .catch(() => on && setSuggestions([]))
      .finally(() => on && setLoadingSuggestions(false));
    return () => {
      on = false;
    };
  }, []);

  const progress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return (
    <Page>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-coffee">
          <span className="h-px w-8 bg-taupe/70" />
          Your Bag
        </span>
        <h1 className="mt-3 font-display text-5xl text-ink sm:text-6xl">
          {cart.length === 0 ? "Your bag" : `Your bag (${cart.reduce((a, i) => a + i.qty, 0)})`}
        </h1>

        {cart.length === 0 ? (
          <div className="mt-12">
            <EmptyState
              title="Your bag is feeling light"
              text="Beautiful skirts and frocks are waiting — let's find the one made for you."
            >
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-cream transition hover:bg-coffee"
              >
                <BagIcon className="h-4 w-4" />
                Start shopping
              </Link>
            </EmptyState>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start">
            {/* items */}
            <div>
              {/* free delivery progress */}
              <Reveal>
                <div className="rounded-3xl bg-sand/50 p-5">
                  <p className="text-[13px] text-ink/70">
                    {freeDeliveryGap > 0 ? (
                      <>
                        You’re <strong className="font-semibold text-espresso">{formatPrice(freeDeliveryGap)}</strong>{" "}
                        away from <strong className="font-semibold text-espresso">free delivery</strong>
                      </>
                    ) : (
                      <>✦ You’ve unlocked <strong className="font-semibold text-espresso">free delivery</strong> — enjoy!</>
                    )}
                  </p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cream-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-coffee to-taupe transition-all duration-700"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </Reveal>

              <ul className="mt-6 divide-y divide-ink/8">
                {cart.map((item, i) => (
                  <Reveal key={item.key} delay={i * 0.05}>
                    <li className="flex gap-4 py-6 sm:gap-6">
                      <Link
                        to={`/product/${item.productId}`}
                        className="shrink-0 overflow-hidden rounded-2xl bg-sand/50"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-32 w-24 object-cover transition-transform duration-500 hover:scale-105 sm:h-40 sm:w-32"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-[10.5px] font-medium uppercase tracking-[0.24em] text-taupe">
                              Size {item.size}
                            </span>
                            <Link
                              to={`/product/${item.productId}`}
                              className="mt-1 block font-display text-lg leading-snug text-ink transition hover:text-coffee sm:text-xl"
                            >
                              {item.name}
                            </Link>
                            <span className="mt-1 block text-sm text-ink/55">
                              {formatPrice(item.price)} each
                            </span>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => removeItem(item.key)}
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/40 transition hover:bg-cream-100 hover:text-coffee"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                          <div className="inline-flex items-center rounded-full border border-ink/15 bg-white/60">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateQty(item.key, -1)}
                              className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-cream-100 disabled:opacity-30"
                              disabled={item.qty <= 1}
                            >
                              −
                            </button>
                            <span className="w-8 text-center text-sm font-medium tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateQty(item.key, 1)}
                              className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-cream-100 disabled:opacity-30"
                              disabled={item.qty >= 10}
                            >
                              +
                            </button>
                          </div>
                          <span className="font-display text-lg text-espresso">
                            {formatPrice(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/8 pt-5">
                <Link
                  to="/shop"
                  className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink/60 transition hover:text-coffee"
                >
                  ← Continue shopping
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    if (confirmClear) {
                      clearCart();
                      setConfirmClear(false);
                    } else {
                      setConfirmClear(true);
                      setTimeout(() => setConfirmClear(false), 3500);
                    }
                  }}
                  className={`rounded-full border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                    confirmClear
                      ? "border-coffee bg-coffee text-cream"
                      : "border-ink/15 text-ink/55 hover:border-coffee hover:text-coffee"
                  }`}
                >
                  {confirmClear ? "Tap again to confirm" : "Clear bag"}
                </button>
              </div>
            </div>

            {/* summary */}
            <Reveal className="lg:sticky lg:top-28">
              <aside className="rounded-[2rem] bg-white/60 p-7 shadow-card ring-1 ring-ink/5">
                <h2 className="font-display text-2xl text-ink">Order Summary</h2>
                <dl className="mt-5 space-y-3.5 text-sm">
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
                <p className="mt-3 text-[11.5px] leading-relaxed text-ink/45">
                  Taxes included. {delivery > 0 && <>Delivery fee waived on orders above {formatPrice(FREE_DELIVERY_THRESHOLD)}. </>}
                  Cash on delivery nationwide.
                </p>
                <Link
                  to="/checkout"
                  className="group mt-6 flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-ink text-[12px] font-semibold uppercase tracking-[0.2em] text-cream shadow transition-all duration-300 hover:bg-coffee"
                >
                  Proceed to Checkout
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <p className="mt-4 text-center text-[11px] uppercase tracking-[0.18em] text-ink/40">
                  ✦ Secure · Trusted by 10,000+ spinners
                </p>
              </aside>
            </Reveal>
          </div>
        )}
      </div>

      {/* suggestions */}
      {cart.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl text-ink">
            You may also <span className="italic text-coffee">love</span>
          </h2>
          <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {loadingSuggestions
              ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : suggestions.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </Page>
  );
}
