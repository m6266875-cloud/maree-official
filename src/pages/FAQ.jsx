import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDownIcon } from "../components/icons";
import { EASE, Page, Reveal, SectionHeading } from "../components/ui";

const GROUPS = [
  {
    id: "ordering",
    title: "Ordering",
    items: [
      {
        q: "How do I place an order?",
        a: "Add your pieces to the bag, head to checkout, fill in your delivery details and confirm. We call to confirm every order before it ships — so keep your phone handy.",
      },
      {
        q: "Do you offer Cash on Delivery?",
        a: "Yes! Every order is Cash on Delivery, nationwide. You pay in cash when your parcel arrives — no cards, no advance payments, no risk.",
      },
      {
        q: "Can I change or cancel my order?",
        a: "You can change sizes or cancel anytime before your order is shipped. Just message us on WhatsApp with your order number (e.g. MR-100001) and we'll take care of it right away.",
      },
      {
        q: "How do I know my order is confirmed?",
        a: "You'll get a confirmation page with your order number (like MR-100001) and a follow-up call from our team. You can also reach us anytime for an update.",
      },
    ],
  },
  {
    id: "delivery",
    title: "Delivery & Shipping",
    items: [
      {
        q: "How long does delivery take?",
        a: "3–5 working days across Pakistan. Karachi, Lahore and Islamabad are usually faster — often 2–3 days.",
      },
      {
        q: "How much is delivery?",
        a: "A flat Rs. 250 anywhere in Pakistan — and completely free on orders above Rs. 4,999.",
      },
      {
        q: "Do you deliver internationally?",
        a: "Not yet — but it's on the list. For now, we're pouring all our love into deliveries across Pakistan.",
      },
      {
        q: "How is my order packed?",
        a: "Each piece arrives in our signature Maree packaging — wrapped in tissue, sealed with a sticker, and protected in a sturdy parcel. Gift-worthy, always.",
      },
    ],
  },
  {
    id: "sizing",
    title: "Sizing & Fit",
    items: [
      {
        q: "How do Maree sizes run?",
        a: "True to size. Corset bodices are fitted by design — if you're between sizes, we suggest sizing up in frocks and staying true in skirts (they have comfortable elasticated waistbands).",
      },
      {
        q: "What sizes do you offer?",
        a: "XS to XL for every piece. If a silhouette runs small or large, we note it on the product page.",
      },
      {
        q: "Can you help me pick a size?",
        a: "Of course — that's what we're here for. Message us on WhatsApp with your height and usual size, and we'll recommend the perfect fit within minutes.",
      },
    ],
  },
  {
    id: "returns",
    title: "Returns & Exchanges",
    items: [
      {
        q: "What is your exchange policy?",
        a: "Size exchanges are free within 7 days of delivery — one WhatsApp message and we arrange the swap. Items must be unworn, unwashed and with tags attached.",
      },
      {
        q: "What if my piece is damaged?",
        a: "We're so sorry! Take a photo within 48 hours of delivery and we'll send a replacement or refund, whichever you prefer. This is rare — every piece is checked twice before packing.",
      },
      {
        q: "Do you offer refunds?",
        a: "We offer store credit for change-of-mind returns, and full refunds for damaged or incorrect items.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    items: [
      {
        q: "What payment methods do you accept?",
        a: "Cash on Delivery, everywhere in Pakistan. That's it — simple and safe.",
      },
      {
        q: "Is COD really safe?",
        a: "Yes — you inspect the parcel at your door before paying. If anything feels off, you can refuse it and you owe nothing.",
      },
      {
        q: "Do prices include taxes?",
        a: "Yes, all prices are final and include applicable taxes. What you see is what you pay.",
      },
    ],
  },
];

function FaqItem({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl bg-white/60 ring-1 ring-ink/5 shadow-card transition-shadow duration-300 hover:shadow-lift">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-display text-[17px] text-ink">{q}</span>
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
            open ? "rotate-180 bg-espresso text-cream" : "bg-sand text-ink/60"
          }`}
        >
          <ChevronDownIcon className="h-4 w-4" />
        </span>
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
            <p className="px-6 pb-6 text-sm leading-relaxed text-ink/65">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [active, setActive] = useState(GROUPS[0].id);

  return (
    <Page>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-coffee">
            <span className="h-px w-8 bg-taupe/70" />
            Help Centre
            <span className="h-px w-8 bg-taupe/70" />
          </span>
          <h1 className="mt-4 font-display text-4xl text-ink sm:text-6xl">
            Frequently asked <span className="italic text-coffee">questions</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-ink/60">
            Everything you might wonder about ordering, delivery, sizing and
            returns — answered honestly.
          </p>
        </div>

        {/* group tabs */}
        <div id="topics" className="mt-10 flex flex-wrap justify-center gap-2.5">
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActive(g.id)}
              className={`rounded-full border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                active === g.id
                  ? "border-ink bg-ink text-cream shadow"
                  : "border-ink/15 bg-white/50 text-ink/60 hover:border-coffee hover:text-coffee"
              }`}
            >
              {g.title}
            </button>
          ))}
        </div>

        {/* active group */}
        <div className="mt-8 space-y-3.5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="space-y-3.5"
            >
              {GROUPS.find((g) => g.id === active).items.map((item, i) => (
                <Reveal key={item.q} delay={i * 0.05} y={14}>
                  <FaqItem q={item.q} a={item.a} defaultOpen={i === 0} />
                </Reveal>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA */}
        <Reveal delay={0.1}>
          <div className="mt-14 rounded-[2rem] bg-espresso px-8 py-10 text-center">
            <SectionHeading
              eyebrow="Still curious?"
              title={
                <span className="text-cream">
                  We're a message <span className="italic text-taupe">away</span>
                </span>
              }
            />
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-cream/65">
              Can't find your answer? Our care team replies the same day —
              usually within the hour.
            </p>
            <Link
              to="/help"
              className="mt-6 inline-flex h-12 items-center rounded-full bg-cream px-8 text-[12px] font-semibold uppercase tracking-[0.2em] text-espresso transition-all duration-300 hover:bg-taupe hover:text-cream"
            >
              Contact us
            </Link>
          </div>
        </Reveal>
      </div>
    </Page>
  );
}
