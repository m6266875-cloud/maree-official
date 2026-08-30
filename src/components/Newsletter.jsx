import { useState } from "react";
import { motion } from "framer-motion";
import { api } from "../api";
import { CheckIcon, SparkleIcon } from "./icons";
import { Reveal, EASE } from "./ui";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | loading | done | error
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (state === "loading") return;
    setState("loading");
    setError("");
    try {
      await api.subscribe(email.trim());
      setState("done");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setState("error");
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-espresso px-6 py-14 text-center sm:px-12 sm:py-16">
          {/* decorative glow */}
          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-coffee/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-taupe/20 blur-3xl" />

          <div className="relative mx-auto max-w-xl">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
              className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-cream/10 text-taupe"
            >
              <SparkleIcon className="h-5 w-5" />
            </motion.span>
            <h2 className="mt-5 font-display text-3xl text-cream sm:text-4xl">
              Join the <span className="italic">Maree</span> list
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/65 sm:text-[15px]">
              Early access to new drops, gentle styling notes and spinners-only
              offers. No noise — just beautiful things.
            </p>

            {state === "done" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2.5 rounded-full bg-cream/10 px-6 py-4 text-sm text-cream"
              >
                <CheckIcon className="h-4 w-4 text-taupe" />
                Welcome to the list — your first note is on its way. ✦
              </motion.div>
            ) : (
              <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full rounded-full border border-cream/20 bg-cream/10 px-6 py-3.5 text-sm text-cream placeholder:text-cream/40 focus:border-taupe focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="shrink-0 rounded-full bg-cream px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-espresso transition-all duration-300 hover:bg-taupe hover:text-cream disabled:opacity-60"
                >
                  {state === "loading" ? "Joining…" : "Subscribe"}
                </button>
              </form>
            )}
            {state === "error" && (
              <p className="mt-3 text-xs text-cream/70">{error}</p>
            )}
            <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-cream/40">
              Unsubscribe anytime · We never share your details
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
