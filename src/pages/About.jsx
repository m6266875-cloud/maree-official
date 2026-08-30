import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRightIcon, LeafIcon, RefreshIcon, SparkleIcon } from "../components/icons";
import { EASE, Page, Reveal, SectionHeading } from "../components/ui";

const VALUES = [
  {
    icon: LeafIcon,
    title: "Softness first",
    text: "We start with fabric, not trends — airy chiffons, crisp cottons and satin-touch weaves chosen for how they feel after hour three.",
  },
  {
    icon: SparkleIcon,
    title: "Honest pricing",
    text: "Every piece sits between Rs. 2,000 and Rs. 7,000. No inflated tags, no artificial sales — just fair prices, always.",
  },
  {
    icon: RefreshIcon,
    title: "Small batches",
    text: "We cut and finish in small runs so nothing sits wasted in a warehouse — and every piece gets the attention it deserves.",
  },
  {
    icon: SparkleIcon,
    title: "Made with care",
    text: "Corset details, hand-finished hems and ribbon ties — small touches that make a Maree piece unmistakably Maree.",
  },
];

export default function About() {
  return (
    <Page>
      {/* hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-[-8%] h-96 w-96 rounded-full bg-latte/40 blur-3xl" />
          <div className="absolute -bottom-24 right-[-6%] h-80 w-80 rounded-full bg-sand/80 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 pb-14 pt-16 text-center sm:px-6 sm:pt-24">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-coffee"
          >
            <span className="h-px w-8 bg-taupe/70" />
            Our Story
            <span className="h-px w-8 bg-taupe/70" />
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            className="mt-5 font-display text-4xl leading-tight text-ink sm:text-6xl"
          >
            Beautiful clothes should feel{" "}
            <span className="italic text-coffee">effortless</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/60"
          >
            Maree is a Pakistani clothing label obsessed with two things: skirts
            and frocks. We design them in soft, breathable fabrics, with corset
            details and gentle pleats that catch the light with every turn —
            because every woman deserves her own twirl.
          </motion.p>
        </div>

        {/* collage */}
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-4 pb-20 sm:px-6 lg:grid-cols-4">
          {[
            { src: "/images/products/paisley-dusk-frock.jpg", cls: "aspect-[3/4]" },
            { src: "/images/products/ivory-bloom-frock.jpg", cls: "aspect-[3/4] translate-y-6" },
            { src: "/images/products/ink-drizzle-skirt.jpg", cls: "aspect-[3/4]" },
            { src: "/images/products/merlot-dolly-frock.jpg", cls: "aspect-[3/4] translate-y-6" },
          ].map((img, i) => (
            <Reveal key={img.src} delay={i * 0.07}>
              <div className={`overflow-hidden rounded-[1.6rem] shadow-card ${img.cls}`}>
                <img
                  src={img.src}
                  alt="Maree collection detail"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* story */}
      <section className="bg-sand/45 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 rotate-2 rounded-[2.2rem] border border-coffee/20" />
              <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
                <img
                  src="/images/products/sahara-bloom-skirt.jpg"
                  alt="Sahara Bloom Maxi Skirt"
                  loading="lazy"
                  className="aspect-[4/4.4] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="How it began"
              title={
                <>
                  From one skirt to a{" "}
                  <span className="italic text-coffee">spin movement</span>
                </>
              }
            />
            <Reveal delay={0.12}>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink/65">
                <p>
                  Maree started in 2021 in a small Lahore studio with a single
                  pleated skirt and a simple promise: premium fabric, fair
                  pricing, and a fit that feels made for you. The skirt sold out
                  in days — and the message was clear. Women were tired of
                  choosing between expensive designer wear and poorly-made
                  fast fashion.
                </p>
                <p>
                  Today we design skirts and frocks exclusively — because
                  mastery lives in focus. Each piece is prototyped, fitted and
                  re-fitted on real bodies before it reaches you, then finished
                  with details like ribbon ties, smocked backs and
                  hand-finished hems.
                </p>
                <p>
                  Every order is shipped COD nationwide, wrapped like a gift
                  and followed by a phone call to make sure it fits just right.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* values */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeading
          eyebrow="What we believe"
          title={
            <>
              Four values, <span className="italic text-coffee">sewn in</span>
            </>
          }
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl bg-white/60 p-7 ring-1 ring-ink/5 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-sand text-espresso">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg text-ink">{v.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/60">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* stats band */}
      <section className="bg-espresso py-16 text-center">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4">
          {[
            ["10k+", "Happy spinners"],
            ["40+", "Silhouettes designed"],
            ["4.9★", "Average rating"],
            ["200+", "Cities delivered to"],
          ].map(([value, label], i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
            >
              <span className="font-display text-4xl text-cream sm:text-5xl">{value}</span>
              <span className="mt-2 block text-[11px] uppercase tracking-[0.24em] text-taupe">
                {label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* quote + CTA */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24">
        <Reveal>
          <span className="font-display text-6xl text-latte">“</span>
          <p className="-mt-6 font-display text-2xl italic leading-relaxed text-ink sm:text-3xl">
            We don't make clothes to be seen. We make them to be{" "}
            <span className="text-coffee">felt</span> — with every spin.
          </p>
          <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.3em] text-ink/45">
            — The Maree Atelier
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <Link
            to="/shop"
            className="group mt-10 inline-flex h-13 items-center gap-2.5 rounded-full bg-ink px-9 text-[12px] font-semibold uppercase tracking-[0.2em] text-cream shadow transition-all duration-400 hover:bg-coffee"
          >
            Shop the collection
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </Page>
  );
}
