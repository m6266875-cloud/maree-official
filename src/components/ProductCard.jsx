import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../api";
import { BagIcon, EyeIcon, HeartIcon } from "./icons";
import { Stars } from "./ui";
import QuickView from "./QuickView";

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [quickView, setQuickView] = useState(false);
  const wished = isWishlisted(product.id);
  const discount =
    product.compareAtPrice != null
      ? Math.round((1 - product.price / product.compareAtPrice) * 100)
      : 0;

  const quickAdd = () => addToCart(product);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
        className="group relative"
      >
        <div className="relative overflow-hidden rounded-2xl bg-sand/50 shadow-card transition-shadow duration-500 group-hover:shadow-lift">
          {/* image */}
          <Link to={`/product/${product.id}`} aria-label={product.name}>
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
              />
            </div>
          </Link>

          {/* badges */}
          <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
            {discount > 0 && (
              <span className="rounded-full bg-coffee px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cream shadow-sm">
                −{discount}%
              </span>
            )}
            {product.tags.includes("new") && (
              <span className="rounded-full bg-cream/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-espresso shadow-sm backdrop-blur">
                New In
              </span>
            )}
            {product.tags.includes("bestseller") && (
              <span className="rounded-full bg-ink/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cream shadow-sm backdrop-blur">
                Best Seller
              </span>
            )}
          </div>

          {/* wishlist */}
          <button
            type="button"
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => toggleWishlist(product.id)}
            className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full shadow-sm backdrop-blur transition-all duration-300 hover:scale-110 ${
              wished ? "bg-coffee text-cream" : "bg-cream/90 text-ink hover:text-coffee"
            }`}
          >
            <HeartIcon filled={wished} className="h-[17px] w-[17px]" />
          </button>

          {/* actions — always visible on touch, hover-reveal on desktop */}
          <div className="absolute inset-x-2.5 bottom-2.5 flex gap-2 md:translate-y-4 md:opacity-0 md:transition-all md:duration-400 md:group-hover:translate-y-0 md:group-hover:opacity-100">
            <button
              type="button"
              onClick={() => setQuickView(true)}
              className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-cream/90 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur transition-colors duration-300 hover:bg-cream"
            >
              <EyeIcon className="h-4 w-4" />
              Quick View
            </button>
            <button
              type="button"
              onClick={quickAdd}
              aria-label="Add to bag"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-cream shadow transition-colors duration-300 hover:bg-coffee"
            >
              <BagIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* info */}
        <div className="mt-4 px-0.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10.5px] font-medium uppercase tracking-[0.24em] text-taupe">
              {product.category}
            </span>
            <Stars rating={product.rating} className="h-3 w-3" />
          </div>
          <Link
            to={`/product/${product.id}`}
            className="mt-1.5 block font-display text-[17px] leading-snug text-ink transition-colors duration-300 hover:text-coffee"
          >
            {product.name}
          </Link>
          <div className="mt-1.5 flex items-center gap-2 text-sm">
            <span className="font-medium text-espresso">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-xs text-ink/35 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </motion.article>

      <QuickView product={product} open={quickView} onClose={() => setQuickView(false)} />
    </>
  );
}
