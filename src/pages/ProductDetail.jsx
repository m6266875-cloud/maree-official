import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { api, formatPrice, FREE_DELIVERY_THRESHOLD } from "../api";
import ProductCard from "../components/ProductCard";
import { useStore } from "../context/StoreContext";
import {
  BagIcon,
  CashIcon,
  ChevronDownIcon,
  HeartIcon,
  RefreshIcon,
  TruckIcon,
} from "../components/icons";
import { EASE, EmptyState, Page, PriceTag, QtyStepper, Stars } from "../components/ui";

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-ink/8">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-4 text-left"
        aria-expanded={open}
      >
        <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-ink">{title}</span>
        <ChevronDownIcon
          className={`h-4 w-4 text-ink/50 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="pb-5 text-sm leading-relaxed text-ink/65">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted, notify } = useStore();

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [sizeHint, setSizeHint] = useState(false);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    let on = true;
    setStatus("loading");
    setProduct(null);
    setSize("");
    setQty(1);
    api
      .getProduct(id)
      .then((d) => {
        if (!on) return;
        setProduct(d.product);
        setStatus("ready");
        return api.getProducts({ category: d.product.category, sort: "rating" }).then((r) => {
          if (on) setRelated(r.products.filter((p) => p.id !== d.product.id).slice(0, 4));
        });
      })
      .catch(() => on && setStatus("error"));
    return () => {
      on = false;
    };
  }, [id]);

  if (status === "loading") {
    return (
      <Page>
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="aspect-[4/5] animate-pulse rounded-[2rem] bg-sand/70" />
          <div className="space-y-5 pt-4">
            <div className="h-3 w-1/3 animate-pulse rounded-full bg-sand/70" />
            <div className="h-10 w-3/4 animate-pulse rounded-full bg-sand/70" />
            <div className="h-4 w-1/2 animate-pulse rounded-full bg-sand/60" />
            <div className="h-24 w-full animate-pulse rounded-2xl bg-sand/50" />
            <div className="h-12 w-full animate-pulse rounded-full bg-sand/60" />
          </div>
        </div>
      </Page>
    );
  }

  if (status === "error" || !product) {
    return (
      <Page>
        <div className="mx-auto max-w-2xl px-4 py-24">
          <EmptyState
            title="This piece has twirled away"
            text="We couldn't find that product — it may have sold out or moved."
          >
            <Link
              to="/shop"
              className="rounded-full bg-ink px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-cream transition hover:bg-coffee"
            >
              Back to the shop
            </Link>
          </EmptyState>
        </div>
      </Page>
    );
  }

  const wished = isWishlisted(product.id);
  const discount =
    product.compareAtPrice != null
      ? Math.round((1 - product.price / product.compareAtPrice) * 100)
      : 0;

  const ensureSize = () => {
    if (!size) {
      setSizeHint(true);
      notify("Please choose a size first");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return false;
    }
    return true;
  };

  const handleAdd = () => {
    if (!ensureSize()) return;
    addToCart(product, size, qty);
  };

  const handleBuyNow = () => {
    if (!ensureSize()) return;
    addToCart(product, size, qty, true);
    navigate("/checkout");
  };

  return (
    <Page>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ink/45">
          <Link to="/" className="transition hover:text-coffee">Home</Link>
          <span className="text-taupe">/</span>
          <Link to={`/${product.category.toLowerCase()}s`} className="transition hover:text-coffee">
            {product.category}
          </Link>
          <span className="text-taupe">/</span>
          <span className="text-ink/70">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* image */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="group relative overflow-hidden rounded-[2rem] bg-sand/40 shadow-card"
            >
              <img
                src={product.image}
                alt={product.name}
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute left-4 top-4 flex flex-col gap-2">
                {discount > 0 && (
                  <span className="rounded-full bg-coffee px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream shadow">
                    Save {discount}%
                  </span>
                )}
                {product.tags.includes("new") && (
                  <span className="rounded-full bg-cream/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-espresso shadow backdrop-blur">
                    New In
                  </span>
                )}
                {product.tags.includes("bestseller") && (
                  <span className="rounded-full bg-ink/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream shadow backdrop-blur">
                    Best Seller
                  </span>
                )}
              </div>
              <button
                type="button"
                aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                onClick={() => toggleWishlist(product.id)}
                className={`absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full shadow transition-all duration-300 hover:scale-110 ${
                  wished ? "bg-coffee text-cream" : "bg-cream/90 text-ink hover:text-coffee"
                }`}
              >
                <HeartIcon filled={wished} className="h-5 w-5" />
              </button>
            </motion.div>
          </div>

          {/* info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">
              {product.category} · {product.length}
            </span>
            <h1 className="mt-2.5 font-display text-4xl leading-tight text-ink sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Stars rating={product.rating} className="h-4 w-4" />
              <span className="text-sm text-ink/55">
                {product.rating} · {product.reviewsCount} reviews
              </span>
              <span className="flex items-center gap-1.5 text-sm text-coffee">
                <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-coffee" />
                In stock — ships in 24h
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} size="xl" />
            </div>

            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink/65">
              {product.description}
            </p>

            {/* sizes */}
            <div className="mt-8">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink">
                  Select size {size && <span className="normal-case tracking-normal text-coffee">— {size}</span>}
                </span>
                <span className="text-xs text-coffee">Size guide on request</span>
              </div>
              <div className={`mt-3 flex flex-wrap gap-2.5 rounded-2xl p-1 transition ${sizeHint && !size ? "ring-1 ring-coffee/60" : ""}`}>
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSize(s);
                      setSizeHint(false);
                    }}
                    className={`grid h-12 min-w-12 place-items-center rounded-full border px-4 text-[13px] font-medium transition-all duration-300 ${
                      size === s
                        ? "border-ink bg-ink text-cream shadow"
                        : "border-ink/15 bg-white/50 text-ink/70 hover:border-coffee hover:text-coffee"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* qty + actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <QtyStepper value={qty} onChange={(v) => setQty(Math.max(1, Math.min(10, v)))} />
              <button
                type="button"
                onClick={handleAdd}
                className="flex h-13 min-w-[200px] flex-1 items-center justify-center gap-2.5 rounded-full bg-ink px-8 text-[12px] font-semibold uppercase tracking-[0.2em] text-cream shadow transition-all duration-300 hover:bg-coffee"
              >
                <BagIcon className="h-4 w-4" />
                Add to Bag
              </button>
            </div>
            <button
              type="button"
              onClick={handleBuyNow}
              className="mt-3 flex h-13 w-full items-center justify-center rounded-full border border-ink bg-transparent text-[12px] font-semibold uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:bg-espresso hover:text-cream"
            >
              Buy It Now
            </button>

            {/* trust */}
            <div className="mt-7 grid grid-cols-3 gap-2 rounded-2xl bg-sand/50 p-4 text-center text-[11px] text-ink/65">
              <span className="flex flex-col items-center gap-1.5">
                <CashIcon className="h-[18px] w-[18px] text-coffee" /> Cash on Delivery
              </span>
              <span className="flex flex-col items-center gap-1.5">
                <TruckIcon className="h-[18px] w-[18px] text-coffee" /> 3–5 day delivery
              </span>
              <span className="flex flex-col items-center gap-1.5">
                <RefreshIcon className="h-[18px] w-[18px] text-coffee" /> Easy exchange
              </span>
            </div>

            {/* details accordions */}
            <div className="mt-8 border-t border-ink/8">
              <Accordion title="Fabric & Care" defaultOpen>
                <p>{product.fabric}. {product.lining}. {product.care}.</p>
              </Accordion>
              <Accordion title="Fit & Details">
                <ul className="list-disc space-y-1.5 pl-5">
                  {product.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                  <li>{product.fit}.</li>
                  <li>{product.length}.</li>
                </ul>
              </Accordion>
              <Accordion title="Shipping & Returns">
                <p>
                  Delivered anywhere in Pakistan within 3–5 working days. Free
                  delivery on orders above {formatPrice(FREE_DELIVERY_THRESHOLD)};
                  otherwise a flat {formatPrice(250)} applies. Size exchanges
                  within 7 days — one WhatsApp message, done.
                </p>
              </Accordion>
            </div>
          </motion.div>
        </div>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">
              You may also <span className="italic text-coffee">love</span>
            </h2>
            <Link
              to={`/${product.category.toLowerCase()}s`}
              className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition hover:text-coffee"
            >
              More {product.category.toLowerCase()}
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </Page>
  );
}
