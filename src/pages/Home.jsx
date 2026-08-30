import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { api, formatPrice } from "../api";
import ProductCard from "../components/ProductCard";
import Newsletter from "../components/Newsletter";
import {
  ArrowRightIcon,
  CashIcon,
  HeartCommentIcon,
  InstagramIcon,
  LeafIcon,
  RefreshIcon,
  SparkleIcon,
  TruckIcon,
} from "../components/icons";
import {
  EASE,
  Page,
  ProductCardSkeleton,
  Reveal,
  SectionHeading,
  Stars,
} from "../components/ui";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const MARQUEE_ITEMS = [
  "New Arrivals",
  "Best Sellers",
  "Cash on Delivery",
  "Free Delivery over Rs. 4,999",
  "Spin in Style",
  "Premium Fabrics",
  "Easy Exchanges",
];

const INSTA_IMAGES = [
  { src: "/images/products/paisley-dusk-frock.jpg", likes: "3.1k" },
  { src: "/images/products/ink-drizzle-skirt.jpg", likes: "2.8k" },
  { src: "/images/products/noir-meadow-frock.jpg", likes: "2.4k" },
  { src: "/images/products/powder-tiered-skirt.jpg", likes: "2.1k" },
  { src: "/images/products/merlot-dolly-frock.jpg", likes: "2.9k" },
  { src: "/images/products/sahara-bloom-skirt.jpg", likes: "1.9k" },
];

const FEATURES = [
  {
    icon: LeafIcon,
    title: "Soft, breathable fabrics",
    text: "Airy chiffons, crisp cottons and satin-touch weaves that feel as beautiful as they look.",
  },
  {
    icon: CashIcon,
    title: "Cash on Delivery",
    text: "Pay when your parcel arrives — safe, simple and available nationwide.",
  },
  {
    icon: TruckIcon,
    title: "Fast, careful delivery",
    text: "Tracked delivery in 3–5 working days, wrapped with the care of a gift.",
  },
  {
    icon: RefreshIcon,
    title: "Easy sizes & exchanges",
    text: "Size swaps within 7 days — one WhatsApp message and we take care of it.",
  },
];

function CategoryTile({ to, image, label, sub, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <Link
        to={to}
        className="group relative block h-[420px] overflow-hidden rounded-[2rem] shadow-card transition-shadow duration-500 hover:shadow-lift lg:h-[520px]"
      >
        <img
          src={image}
          alt={`Shop ${label}`}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 sm:p-9">
          <div>
            <span className="text-[10.5px] font-medium uppercase tracking-[0.3em] text-cream/80">
              The Collection
            </span>
            <h3 className="mt-1.5 font-display text-4xl text-cream sm:text-5xl">{label}</h3>
            <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-cream/75">{sub}</p>
          </div>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream/95 text-ink transition-all duration-500 group-hover:bg-coffee group-hover:text-cream">
            <ArrowRightIcon className="h-5 w-5 transition-transform duration-500 group-hover:-rotate-45" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

function ProductRow({ eyebrow, title, subtitle, params, linkTo, cta = "View all" }) {
  const [state, setState] = useState({ loading: true, items: [], error: false });
  const [tick, setTick] = useState(0);
  const key = JSON.stringify(params);

  useEffect(() => {
    let on = true;
    setState({ loading: true, items: [], error: false });
    api
      .getProducts(params)
      .then((d) => on && setState({ loading: false, items: d.products, error: false }))
      .catch(() => on && setState({ loading: false, items: [], error: true }));
    return () => {
      on = false;
    };
  }, [key, tick]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <SectionHeading align="left" eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <Reveal delay={0.2}>
          <Link
            to={linkTo}
            className="group inline-flex items-center gap-2.5 border-b border-ink/25 pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink transition-colors hover:border-coffee hover:text-coffee"
          >
            {cta}
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {state.loading
          ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
          : state.items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>

      {!state.loading && state.error && (
        <p className="mt-6 text-center text-sm text-ink/55">
          We couldn’t load this collection.{" "}
          <button
            type="button"
            onClick={() => setTick((t) => t + 1)}
            className="font-medium text-coffee underline underline-offset-4"
          >
            Try again
          </button>
        </p>
      )}
    </section>
  );
}

export default function Home() {
  const [reviews, setReviews] = useState(null);
  const [reviewsError, setReviewsError] = useState(false);

  useEffect(() => {
    let on = true;
    api
      .getReviews()
      .then((d) => on && setReviews(d))
      .catch(() => on && setReviewsError(true));
    return () => {
      on = false;
    };
  }, []);

  return (
    <Page>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-44 right-[-12%] h-[34rem] w-[34rem] rounded-full bg-latte/45 blur-3xl" />
          <div className="absolute -bottom-24 left-[-10%] h-[28rem] w-[28rem] rounded-full bg-sand/80 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:px-8 lg:pb-24 lg:pt-20">
          {/* copy */}
          <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-xl">
            <motion.p
              variants={fadeUp}
              className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.34em] text-coffee"
            >
              <SparkleIcon className="h-4 w-4" />
              New Season · Ready to Wear
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mt-5 font-display text-[64px] leading-[0.9] tracking-tight text-ink sm:text-[92px] lg:text-[108px]"
            >
              Maree
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-3 font-display text-2xl italic text-coffee sm:text-3xl"
            >
              Spin in Style
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/60"
            >
              Elegant skirts &amp; frocks in soft, breathable fabrics — corset
              details, gentle pleats and full skirts that move with you. Made
              in Pakistan, priced from Rs. 2,000 to Rs. 7,000.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/skirts"
                className="group inline-flex h-13 items-center gap-2.5 rounded-full bg-ink px-8 text-[12px] font-semibold uppercase tracking-[0.2em] text-cream shadow-lift transition-all duration-400 hover:bg-coffee"
              >
                Shop Skirts
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/frocks"
                className="inline-flex h-13 items-center gap-2.5 rounded-full border border-ink/20 bg-cream/60 px-8 text-[12px] font-semibold uppercase tracking-[0.2em] text-ink backdrop-blur transition-all duration-400 hover:border-ink hover:bg-ink hover:text-cream"
              >
                Shop Frocks
              </Link>
            </motion.div>

            <motion.ul
              variants={fadeUp}
              className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] text-ink/60"
            >
              <li className="flex items-center gap-2">
                <CashIcon className="h-4 w-4 text-coffee" /> Cash on Delivery
              </li>
              <li className="flex items-center gap-2">
                <TruckIcon className="h-4 w-4 text-coffee" /> 3–5 day delivery
              </li>
              <li className="flex items-center gap-2">
                <RefreshIcon className="h-4 w-4 text-coffee" /> Easy exchange
              </li>
            </motion.ul>
          </motion.div>

          {/* visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.3, ease: EASE }}
            className="relative mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[430px]"
          >
            <div className="relative overflow-hidden rounded-b-[2.5rem] rounded-t-[999px] border-[10px] border-white/80 shadow-lift ring-1 ring-ink/5">
              <img
                src="/images/products/merlot-dolly-frock.jpg"
                alt="Merlot Dolly Frock — burgundy corset frock"
                className="aspect-[4/5.4] w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/40 to-transparent" />
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-cream/90 px-4 py-2 text-[11px] font-medium text-espresso shadow backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-coffee" />
                Merlot Dolly Frock · {formatPrice(5250)}
              </div>
            </div>

            {/* rotating badge */}
            <div className="absolute -top-5 -right-3 hidden h-28 w-28 place-items-center rounded-full bg-cream/90 shadow-card backdrop-blur sm:grid lg:-right-8 lg:h-32 lg:w-32">
              <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow text-espresso">
                <defs>
                  <path
                    id="circlePath"
                    d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                  />
                </defs>
                <text className="fill-current text-[9.5px] font-medium uppercase tracking-[0.3em]">
                  <textPath href="#circlePath">spin in style · maree · new in ·</textPath>
                </text>
              </svg>
              <SparkleIcon className="h-6 w-6 text-coffee" />
            </div>

            {/* floating mini card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-8 bottom-16 hidden w-28 overflow-hidden rounded-2xl border-[6px] border-white/80 bg-cream shadow-lift sm:block lg:-left-14 lg:w-32"
            >
              <img
                src="/images/products/gingham-rouge-frock.jpg"
                alt="Gingham Rouge Frock"
                className="aspect-[4/5] w-full object-cover"
              />
              <span className="absolute left-2 top-2 rounded-full bg-coffee px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-cream">
                New In
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── MARQUEE ──────────────────────────────────────────── */}
      <section className="overflow-hidden border-y border-ink/5 bg-ink py-3.5">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="flex items-center gap-8 px-8 text-[11px] font-medium uppercase tracking-[0.32em] text-cream/75"
                >
                  {item}
                  <SparkleIcon className="h-3.5 w-3.5 text-taupe" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORY TILES ───────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="The Collection"
          title={
            <>
              Shop <span className="italic text-coffee">skirts</span> &amp;{" "}
              <span className="italic text-coffee">frocks</span>
            </>
          }
          subtitle="Two obsessions, one dreamy wardrobe. Every piece between Rs. 2,000 and Rs. 7,000."
        />
        <div className="mt-11 grid gap-5 md:grid-cols-2">
          <CategoryTile
            to="/skirts"
            image="/images/products/powder-tiered-skirt.jpg"
            label="Skirts"
            sub="Pleats, tiers and twirl-worthy lengths · from Rs. 2,950"
          />
          <CategoryTile
            to="/frocks"
            image="/images/products/gingham-rouge-frock.jpg"
            label="Frocks"
            sub="Corset details, puff sleeves & full skirts · from Rs. 4,750"
            delay={0.12}
          />
        </div>
      </section>

      {/* ── PRODUCT ROWS ─────────────────────────────────────── */}
      <ProductRow
        eyebrow="Handpicked"
        title={
          <>
            Featured <span className="italic text-coffee">Pieces</span>
          </>
        }
        subtitle="The silhouettes our spinners reach for first — corset frocks, pleated skirts and everything in between."
        params={{ featured: "true", limit: 4 }}
        linkTo="/shop"
      />

      <div className="mx-auto h-px max-w-7xl bg-ink/8 sm:px-6 lg:px-8" />

      <ProductRow
        eyebrow="Just dropped"
        title={
          <>
            New <span className="italic text-coffee">Arrivals</span>
          </>
        }
        subtitle="Fresh off the atelier table — the latest cuts, prints and moods."
        params={{ tag: "new", limit: 4, sort: "newest" }}
        linkTo="/shop?tag=new"
        cta="Shop new in"
      />

      <div className="mx-auto h-px max-w-7xl bg-ink/8 sm:px-6 lg:px-8" />

      <ProductRow
        eyebrow="Loved most"
        title={
          <>
            Best <span className="italic text-coffee">Sellers</span>
          </>
        }
        subtitle="Reordered, re-worn and raved about — the pieces everyone keeps coming back for."
        params={{ tag: "bestseller", limit: 4, sort: "rating" }}
        linkTo="/shop?tag=bestseller"
        cta="Shop best sellers"
      />

      {/* ── BRAND STORY ──────────────────────────────────────── */}
      <section className="mt-8 bg-sand/45 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal className="relative">
            <div className="absolute -inset-4 -rotate-2 rounded-[2.2rem] border border-coffee/20" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
              <img
                src="/images/products/ivory-bloom-frock.jpg"
                alt="Ivory Bloom Corset Frock on a dress form"
                className="aspect-[4/4.6] w-full object-cover"
              />
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-7 right-5 rounded-2xl bg-cream px-6 py-5 text-center shadow-lift ring-1 ring-ink/5 sm:right-8"
            >
              <span className="font-display text-3xl text-espresso">10k+</span>
              <span className="mt-1 block text-[11px] uppercase tracking-[0.2em] text-ink/55">
                happy spinners
              </span>
            </motion.div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="The Maree Story"
              title={
                <>
                  Made to twirl.{" "}
                  <span className="italic text-coffee">Made to last.</span>
                </>
              }
            />
            <Reveal delay={0.15}>
              <p className="mt-6 text-[15px] leading-relaxed text-ink/65">
                Maree began with a simple belief — that beautiful clothes should
                feel effortless. We design skirts and frocks in soft, breathable
                fabrics, with corset details and gentle pleats that catch the
                light with every turn.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink/65">
                Every piece is cut and finished in small batches, priced honestly
                between Rs. 2,000 and Rs. 7,000, and delivered to your door
                anywhere in Pakistan.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-9 grid grid-cols-3 gap-4 border-y border-ink/10 py-6">
                {[
                  ["2021", "Est. in Lahore"],
                  ["40+", "silhouettes"],
                  ["4.9★", "avg. rating"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <span className="font-display text-2xl text-espresso sm:text-3xl">{value}</span>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.18em] text-ink/50">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <Link
                to="/about"
                className="group mt-8 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink transition-colors hover:text-coffee"
              >
                Read our story
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE MAREE ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Why Maree"
          title={
            <>
              The Maree <span className="italic text-coffee">promise</span>
            </>
          }
          subtitle="Four quiet promises behind every skirt and frock we send out."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="group h-full rounded-3xl bg-white/60 p-7 ring-1 ring-ink/5 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-sand text-espresso transition-colors duration-500 group-hover:bg-espresso group-hover:text-cream">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg text-ink">{f.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/60">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────────── */}
      <section className="bg-sand/45 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Customer Love"
            title={
              <>
                Loved by <span className="italic text-coffee">spinners</span>
              </>
            }
            subtitle={
              reviews
                ? `Rated ${reviews.averageRating} out of 5 by ${reviews.total} verified reviews`
                : "Real words from real spinners across Pakistan"
            }
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {!reviews && !reviewsError &&
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-56 animate-pulse rounded-3xl bg-white/60" />
              ))}
            {reviewsError && (
              <p className="text-center text-sm text-ink/55 sm:col-span-2 lg:col-span-3">
                Reviews are taking a breather — check back in a moment.
              </p>
            )}
            {reviews?.reviews.map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 0.08}>
                <figure className="flex h-full flex-col rounded-3xl bg-cream-50/80 p-7 ring-1 ring-ink/5 shadow-card">
                  <Stars rating={r.rating} />
                  <blockquote className="mt-4 flex-1 font-display text-[17px] italic leading-relaxed text-ink/80">
                    “{r.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/8 pt-5">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-sand font-display text-coffee">
                      {r.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-ink">{r.name}</span>
                      <span className="block text-[11px] uppercase tracking-[0.16em] text-ink/45">
                        {r.city} · {r.title}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM ────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="On Instagram"
            title={
              <>
                <span className="italic text-coffee">@maree.official</span>
              </>
            }
            subtitle="Daily twirls, styling notes and behind-the-seams moments."
          />
          <Reveal delay={0.15}>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="group inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition-all duration-400 hover:border-coffee hover:bg-coffee hover:text-cream"
            >
              <InstagramIcon className="h-4 w-4" />
              Follow us
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {INSTA_IMAGES.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.05}>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="group relative block aspect-square overflow-hidden rounded-2xl"
                aria-label="Instagram post"
              >
                <img
                  src={img.src}
                  alt="Maree on Instagram"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-ink/45 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  <HeartCommentIcon className="h-5 w-5 text-cream" />
                  <span className="text-xs font-medium text-cream">{img.likes}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────────────── */}
      <Newsletter />
    </Page>
  );
}
