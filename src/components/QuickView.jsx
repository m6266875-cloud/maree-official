import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../api";
import { BagIcon, CloseIcon, HeartIcon } from "./icons";
import { EASE, Stars } from "./ui";

export default function QuickView({ product, open, onClose }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [size, setSize] = useState("");

  useEffect(() => {
    if (open && product) {
      setSize(product.sizes[Math.floor(product.sizes.length / 2)]);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, product]);

  if (!product) return null;
  const wished = isWishlisted(product.id);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-t-[2rem] bg-cream shadow-lift sm:grid-cols-2 sm:rounded-[2rem] md:overflow-hidden"
          >
            <button
              type="button"
              aria-label="Close quick view"
              onClick={onClose}
              className="absolute right-3.5 top-3.5 z-10 grid h-9 w-9 place-items-center rounded-full bg-cream/85 text-ink shadow backdrop-blur transition hover:bg-cream"
            >
              <CloseIcon className="h-4.5 w-4.5" />
            </button>

            {/* image */}
            <div className="relative aspect-[4/5] max-h-[46vh] w-full overflow-hidden bg-sand/40 sm:max-h-none">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover object-top"
              />
              {product.compareAtPrice && (
                <span className="absolute left-3.5 top-3.5 rounded-full bg-coffee px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cream">
                  Save {formatPrice(product.compareAtPrice - product.price)}
                </span>
              )}
            </div>

            {/* details */}
            <div className="flex flex-col gap-4 p-6 sm:overflow-y-auto sm:p-7">
              <div>
                <span className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-taupe">
                  {product.category} · {product.fabric.split(";")[0]}
                </span>
                <h3 className="mt-2 font-display text-2xl leading-tight text-ink sm:text-[26px]">
                  {product.name}
                </h3>
                <div className="mt-2 flex items-center gap-2">
                  <Stars rating={product.rating} />
                  <span className="text-xs text-ink/50">
                    {product.rating} · {product.reviewsCount} reviews
                  </span>
                </div>
              </div>

              <p className="line-clamp-3 text-sm leading-relaxed text-ink/65">
                {product.description}
              </p>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink/60">
                    Size — {size}
                  </span>
                  <span className="text-xs text-coffee">Size guide</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`grid h-10 min-w-10 place-items-center rounded-full border px-3 text-xs font-medium transition-all duration-300 ${
                        size === s
                          ? "border-ink bg-ink text-cream"
                          : "border-ink/15 bg-white/50 text-ink/70 hover:border-coffee hover:text-coffee"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-1 flex items-center gap-3">
                <span className="font-display text-2xl text-espresso">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-ink/35 line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>

              <div className="mt-auto flex flex-col gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, size);
                    onClose();
                  }}
                  className="flex h-12 items-center justify-center gap-2.5 rounded-full bg-ink text-xs font-semibold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-coffee"
                >
                  <BagIcon className="h-4 w-4" />
                  Add to Bag
                </button>
                <div className="flex gap-2.5">
                  <Link
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="flex h-11 flex-1 items-center justify-center rounded-full border border-ink/15 text-xs font-medium uppercase tracking-[0.16em] text-ink transition hover:border-ink"
                  >
                    Full Details
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle wishlist"
                    onClick={() => toggleWishlist(product.id)}
                    className={`grid h-11 w-11 place-items-center rounded-full border transition ${
                      wished
                        ? "border-coffee bg-coffee text-cream"
                        : "border-ink/15 text-ink hover:border-coffee hover:text-coffee"
                    }`}
                  >
                    <HeartIcon filled={wished} className="h-4.5 w-4.5" />
                  </button>
                </div>
                <p className="mt-1 text-center text-[11px] text-ink/45">
                  ✦ Cash on Delivery · 3–5 day delivery · Easy exchange
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
