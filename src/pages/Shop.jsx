import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "../api";
import ProductCard from "../components/ProductCard";
import { useStore } from "../context/StoreContext";
import { CloseIcon, HeartIcon, SearchIcon } from "../components/icons";
import { EmptyState, Page, ProductCardSkeleton } from "../components/ui";

const PRICE_RANGES = [
  { label: "Any price", min: "", max: "" },
  { label: "Under Rs. 3,000", min: 2000, max: 2999 },
  { label: "Rs. 3,000 – 5,000", min: 3000, max: 5000 },
  { label: "Rs. 5,000 – 7,000", min: 5001, max: 7000 },
];

const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

const BANNERS = {
  skirts: {
    image: "/images/products/ink-drizzle-skirt.jpg",
    eyebrow: "The Skirt Edit",
    heading: "Skirts",
    copy: "Pleats, tiers and twirl-worthy lengths — cut in soft, breathable weaves that move with you.",
  },
  frocks: {
    image: "/images/products/noir-meadow-frock.jpg",
    eyebrow: "The Frock Edit",
    heading: "Frocks",
    copy: "Corset details, puff sleeves and full, dreamy skirts — romance, made wearable.",
  },
};

export default function Shop({ category = "", banner = null }) {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { wishlist } = useStore();

  const [state, setState] = useState({ loading: true, items: [], error: false });
  const [tick, setTick] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(params.get("q") || "");

  const q = params.get("q") || "";
  const cat = params.get("cat") || (category ? category.toLowerCase() : "");
  const tag = params.get("tag") || "";
  const sort = params.get("sort") || "newest";
  const priceIdx = Number(params.get("price") || 0);
  const range = PRICE_RANGES[priceIdx] || PRICE_RANGES[0];
  const atWishlist = params.get("at") === "wishlist";

  const queryKey = JSON.stringify({ q, cat, tag, sort, priceIdx, tick });

  useEffect(() => {
    let on = true;
    setState({ loading: true, items: [], error: false });
    api
      .getProducts({
        search: q,
        category: cat,
        sort,
        min: range.min,
        max: range.max,
        tag: tag || undefined,
      })
      .then((d) => {
        if (!on) return;
        let items = d.products;
        if (atWishlist) items = items.filter((p) => wishlist.includes(p.id));
        setState({ loading: false, items, error: false });
      })
      .catch(() => on && setState({ loading: false, items: [], error: true }));
    return () => {
      on = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryKey, atWishlist, wishlist]);

  // debounce search input → url param
  useEffect(() => {
    const t = setTimeout(() => {
      if (searchInput !== q) updateParams({ q: searchInput }, { keepSamePage: true });
    }, 420);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const updateParams = (changes, options = {}) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => {
      if (v === "" || v === null || v === undefined || v === 0) next.delete(k);
      else next.set(k, v);
    });
    if (options.keepSamePage) {
      setParams(next, { replace: true });
    } else {
      next.delete("page");
      setParams(next);
    }
  };

  const clearAll = () => {
    setSearchInput("");
    setParams(new URLSearchParams(), { replace: true });
  };

  const heading = banner ? BANNERS[banner].heading : category || "All Pieces";
  const hasActiveFilters =
    q || tag || atWishlist || priceIdx !== 0 || (cat && !category);

  const chipCls = (active) =>
    `shrink-0 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
      active
        ? "border-ink bg-ink text-cream shadow"
        : "border-ink/15 bg-white/50 text-ink/65 hover:border-coffee hover:text-coffee"
    }`;

  return (
    <Page>
      {/* banner */}
      {banner ? (
        <section className="relative overflow-hidden">
          <img
            src={BANNERS[banner].image}
            alt={BANNERS[banner].heading}
            className="absolute inset-0 h-full w-full object-cover object-[center_28%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/35 to-transparent" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-cream/85"
            >
              <span className="h-px w-8 bg-taupe" />
              {BANNERS[banner].eyebrow}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-3 font-display text-5xl text-cream sm:text-7xl"
            >
              {BANNERS[banner].heading}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mt-4 max-w-md text-[15px] leading-relaxed text-cream/80"
            >
              {BANNERS[banner].copy}
            </motion.p>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-7xl px-4 pb-2 pt-12 sm:px-6 sm:pt-16 lg:px-8">
          <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-coffee">
            <span className="h-px w-8 bg-taupe/70" />
            The Collection
          </span>
          <h1 className="mt-3 font-display text-5xl text-ink sm:text-6xl">{heading}</h1>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink/60">
            Every Maree piece, priced between Rs. 2,000 and Rs. 7,000 — made to
            spin in style.
          </p>
        </section>
      )}

      {/* filter toolbar */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white/50 p-4 ring-1 ring-ink/5 shadow-card sm:p-5">
          {/* row 1 — search + controls */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex min-w-[200px] flex-1 items-center gap-3 rounded-full border border-ink/10 bg-cream-50 px-5 py-2.5 transition focus-within:border-coffee">
              <SearchIcon className="h-4 w-4 shrink-0 text-taupe" />
              <input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search the collection…"
                className="w-full bg-transparent text-sm focus:outline-none"
              />
              {searchInput && (
                <button type="button" aria-label="Clear search" onClick={() => setSearchInput("")}>
                  <CloseIcon className="h-3.5 w-3.5 text-ink/40 hover:text-ink" />
                </button>
              )}
            </label>

            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className="rounded-full border border-ink/15 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:border-ink md:hidden"
            >
              {filtersOpen ? "Hide filters" : "Filters"}
            </button>

            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value === "newest" ? "" : e.target.value })}
              className="rounded-full border border-ink/15 bg-cream-50 px-4 py-2.5 text-xs font-medium text-ink focus:border-coffee focus:outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          {/* row 2 — chips (collapsible on mobile) */}
          <div className={`${filtersOpen ? "flex" : "hidden"} flex-wrap items-center gap-2 pt-4 md:flex`}>
            {/* categories */}
            <button
              type="button"
              onClick={() => (category ? navigate("/shop") : updateParams({ cat: "" }))}
              className={chipCls(!cat && !atWishlist && !tag)}
            >
              All
            </button>
            <button
              type="button"
              onClick={() =>
                category
                  ? navigate("/skirts")
                  : updateParams({ cat: "skirts", at: "", tag: "" })
              }
              className={chipCls(cat === "skirts")}
            >
              Skirts
            </button>
            <button
              type="button"
              onClick={() =>
                category
                  ? navigate("/frocks")
                  : updateParams({ cat: "frocks", at: "", tag: "" })
              }
              className={chipCls(cat === "frocks")}
            >
              Frocks
            </button>

            <span className="mx-1 hidden h-6 w-px bg-ink/10 sm:block" />

            {/* tag chips */}
            <button
              type="button"
              onClick={() => updateParams({ tag: tag === "new" ? "" : "new" })}
              className={chipCls(tag === "new")}
            >
              New Arrivals
            </button>
            <button
              type="button"
              onClick={() => updateParams({ tag: tag === "bestseller" ? "" : "bestseller" })}
              className={chipCls(tag === "bestseller")}
            >
              Best Sellers
            </button>
            {wishlist.length > 0 && (
              <button
                type="button"
                onClick={() => updateParams({ at: atWishlist ? "" : "wishlist" })}
                className={`${chipCls(atWishlist)} flex items-center gap-1.5`}
              >
                <HeartIcon filled={atWishlist} className="h-3.5 w-3.5" />
                Wishlist ({wishlist.length})
              </button>
            )}

            <span className="mx-1 hidden h-6 w-px bg-ink/10 sm:block" />

            {/* price */}
            <select
              aria-label="Filter by price"
              value={priceIdx}
              onChange={(e) => updateParams({ price: e.target.value === "0" ? "" : e.target.value })}
              className="rounded-full border border-ink/15 bg-cream-50 px-4 py-2.5 text-xs font-medium text-ink focus:border-coffee focus:outline-none"
            >
              {PRICE_RANGES.map((r, i) => (
                <option key={r.label} value={i}>
                  {r.label}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-coffee underline underline-offset-4 hover:text-espresso"
              >
                Clear all
              </button>
            )}
          </div>
        </div>

        {/* results */}
        <div className="mt-9">
          <p className="text-[12px] uppercase tracking-[0.2em] text-ink/45">
            {state.loading
              ? "Gathering the pieces…"
              : `${state.items.length} ${state.items.length === 1 ? "piece" : "pieces"}${q ? ` for “${q}”` : ""}`}
          </p>

          {state.error ? (
            <div className="mt-8">
              <EmptyState
                title="We hit a gentle snag"
                text="The collection could not be loaded. Please try again."
              >
                <button
                  type="button"
                  onClick={() => setTick((t) => t + 1)}
                  className="rounded-full bg-ink px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-cream transition hover:bg-coffee"
                >
                  Try again
                </button>
              </EmptyState>
            </div>
          ) : state.loading ? (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : state.items.length === 0 ? (
            <div className="mt-8">
              <EmptyState
                title={atWishlist ? "Your wishlist is empty" : "Nothing found"}
                text={
                  atWishlist
                    ? "Tap the little heart on any piece to keep it here for later."
                    : "Try a different search or loosen the filters — the perfect twirl is waiting."
                }
              >
                <button
                  type="button"
                  onClick={clearAll}
                  className="rounded-full bg-ink px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-cream transition hover:bg-coffee"
                >
                  {atWishlist ? "Browse the collection" : "Clear filters"}
                </button>
              </EmptyState>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {state.items.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>

        {/* shop elsewhere hint on locked category pages */}
        {category && (
          <p className="mt-14 text-center text-sm text-ink/55">
            Looking for something else?{" "}
            <button
              type="button"
              onClick={() => navigate("/shop")}
              className="font-medium text-coffee underline underline-offset-4 hover:text-espresso"
            >
              Browse the full collection
            </button>
          </p>
        )}
      </section>
    </Page>
  );
}
