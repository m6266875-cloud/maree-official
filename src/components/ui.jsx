import { motion } from "framer-motion";
import { formatPrice } from "../api";
import { StarIcon } from "./icons";

export const EASE = [0.22, 1, 0.36, 1];

/** Page transition wrapper — used inside AnimatePresence. */
export function Page({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Soft scroll-reveal wrapper. */
export function Reveal({ children, delay = 0, y = 28, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Elegant section heading with eyebrow + serif title. */
export function SectionHeading({ eyebrow, title, subtitle, align = "center", className = "" }) {
  const alignCls =
    align === "left"
      ? "items-start text-left"
      : "items-center text-center";
  return (
    <div className={`flex flex-col gap-3 ${alignCls} ${className}`}>
      {eyebrow && (
        <Reveal>
          <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-coffee">
            <span className="h-px w-8 bg-taupe/70" />
            {eyebrow}
            {align === "center" && <span className="h-px w-8 bg-taupe/70" />}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.16}>
          <p className="max-w-xl text-[15px] leading-relaxed text-ink/60">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Rating stars. */
export function Stars({ rating, className = "w-3.5 h-3.5" }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-coffee" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon
          key={i}
          className={`${className} ${i <= Math.round(rating) ? "text-coffee" : "text-latte"}`}
        />
      ))}
    </span>
  );
}

/** PKR price display with optional compare-at. */
export function PriceTag({ price, compareAtPrice = null, size = "md", className = "" }) {
  const sizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-2xl",
    xl: "text-3xl",
  };
  const save = compareAtPrice ? compareAtPrice - price : 0;
  return (
    <span className={`inline-flex flex-wrap items-baseline gap-2 ${className}`}>
      <span className={`${sizes[size]} font-medium text-espresso`}>{formatPrice(price)}</span>
      {compareAtPrice && (
        <>
          <span className="text-sm text-ink/40 line-through">{formatPrice(compareAtPrice)}</span>
          <span className="rounded-full bg-coffee/10 px-2 py-0.5 text-[11px] font-medium text-coffee">
            Save {formatPrice(save)}
          </span>
        </>
      )}
    </span>
  );
}

/** Quantity stepper. */
export function QtyStepper({ value, onChange, className = "" }) {
  return (
    <div className={`inline-flex items-center rounded-full border border-ink/15 bg-white/60 ${className}`}>
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
        className="grid h-9 w-9 place-items-center rounded-full text-ink/70 transition hover:bg-cream-100 hover:text-ink disabled:opacity-30"
        disabled={value <= 1}
      >
        −
      </button>
      <span className="w-8 text-center text-sm font-medium tabular-nums">{value}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        className="grid h-9 w-9 place-items-center rounded-full text-ink/70 transition hover:bg-cream-100 hover:text-ink disabled:opacity-30"
        disabled={value >= 10}
      >
        +
      </button>
    </div>
  );
}

/** Loading skeleton for product cards. */
export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/5] rounded-2xl bg-sand/80" />
      <div className="mt-4 h-3 w-1/3 rounded-full bg-sand/80" />
      <div className="mt-2 h-4 w-3/4 rounded-full bg-sand/80" />
      <div className="mt-3 h-3 w-1/2 rounded-full bg-sand/60" />
    </div>
  );
}

/** Empty state with elegant typography. */
export function EmptyState({ title, text, children }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-taupe/50 bg-cream-50/60 px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-sand text-2xl">✦</span>
      <h3 className="font-display text-2xl text-ink">{title}</h3>
      {text && <p className="max-w-sm text-sm leading-relaxed text-ink/60">{text}</p>}
      {children}
    </div>
  );
}

/** Inline spinner. */
export function Spinner({ className = "h-4 w-4" }) {
  return (
    <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
