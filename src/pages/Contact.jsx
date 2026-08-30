import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "../api";
import {
  CheckIcon,
  InstagramIcon,
  WhatsAppIcon,
} from "../components/icons";
import { EASE, Page, Reveal, Spinner } from "../components/ui";

const CHANNELS = [
  {
    icon: WhatsAppIcon,
    title: "WhatsApp us",
    lines: ["+92 300 000 0000", "Mon – Sat · 10am – 7pm"],
    note: "Fastest for order updates & size help",
  },
  {
    icon: InstagramIcon,
    title: "DM on Instagram",
    lines: ["@maree.official", "Replies within a few hours"],
    note: "Styling questions & new drops",
  },
  {
    icon: CheckIcon,
    title: "Email us",
    lines: ["hello@maree.pk", "Replies within 24 hours"],
    note: "For anything longer than a sentence",
  },
];

const TOPICS = [
  { label: "Order & delivery status", to: "/faq" },
  { label: "Size & fit guidance", to: "/faq" },
  { label: "Returns & exchanges", to: "/faq" },
  { label: "Payment & COD", to: "/faq" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "Order & delivery", message: "" });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const [errorMsg, setErrorMsg] = useState("");

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (state === "sending") return;
    const er = {};
    if (form.name.trim().length < 3) er.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      er.email = "Please enter a valid email";
    if (form.message.trim().length < 10) er.message = "Tell us a little more (at least 10 characters)";
    setErrors(er);
    if (Object.keys(er).length) return;
    setState("sending");
    setErrorMsg("");
    try {
      await api.submitContact(form);
      setState("done");
    } catch (err) {
      setState("error");
      setErrorMsg(err.message || "We couldn't send your message. Please try again.");
    }
  };

  const inputCls = (key) =>
    `w-full rounded-2xl border bg-cream-50/80 px-5 py-3.5 text-[15px] text-ink placeholder:text-ink/30 transition focus:outline-none ${
      errors[key] ? "border-coffee/70 ring-1 ring-coffee/40" : "border-ink/12 focus:border-coffee/60"
    }`;

  return (
    <Page>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* hero */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-coffee">
            <span className="h-px w-8 bg-taupe/70" />
            Contact & Help
            <span className="h-px w-8 bg-taupe/70" />
          </span>
          <h1 className="mt-4 font-display text-4xl text-ink sm:text-6xl">
            How can we <span className="italic text-coffee">help</span> you?
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/60">
            Questions about sizing, delivery or an order? We’re real humans who
            answer quickly — usually the same day.
          </p>
        </div>

        {/* channels */}
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {CHANNELS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl bg-white/60 p-7 text-center ring-1 ring-ink/5 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="mx-auto grid h-[52px] w-[52px] place-items-center rounded-full bg-sand text-espresso">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg text-ink">{c.title}</h3>
                {c.lines.map((l) => (
                  <p key={l} className="mt-1.5 text-sm text-ink/65">{l}</p>
                ))}
                <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-taupe">{c.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_400px] lg:items-start">
          {/* form */}
          <Reveal>
            <section className="rounded-[2rem] bg-white/60 p-7 shadow-card ring-1 ring-ink/5 sm:p-9">
              <h2 className="font-display text-3xl text-ink">Send a message</h2>
              <p className="mt-2 text-sm text-ink/55">
                We read every message — usually we reply within a few hours.
              </p>

              {state === "done" ? (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-sand/60 px-6 py-12 text-center"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-espresso text-cream">
                    <CheckIcon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl text-ink">Message received ✦</h3>
                  <p className="max-w-sm text-sm leading-relaxed text-ink/60">
                    Thank you, {form.name.split(" ")[0]}! We’ll get back to you at{" "}
                    <span className="font-medium text-espresso">{form.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({ name: "", email: "", subject: "Order & delivery", message: "" });
                      setState("idle");
                    }}
                    className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee underline underline-offset-4"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60">
                      Your name
                    </label>
                    <input
                      id="c-name"
                      value={form.name}
                      onChange={set("name")}
                      placeholder="Ayesha Khan"
                      className={inputCls("name")}
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-coffee">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60">
                      Email
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={set("email")}
                      placeholder="you@example.com"
                      className={inputCls("email")}
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-coffee">{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-subject" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60">
                      Topic
                    </label>
                    <select
                      id="c-subject"
                      value={form.subject}
                      onChange={set("subject")}
                      className={inputCls("subject")}
                    >
                      {TOPICS.map((t) => (
                        <option key={t.label}>{t.label}</option>
                      ))}
                      <option>Something else</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-message" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60">
                      Message
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      value={form.message}
                      onChange={set("message")}
                      placeholder="Tell us what's on your mind…"
                      className={`${inputCls("message")} resize-none`}
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-coffee">{errors.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={state === "sending"}
                      className="flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-ink text-[12px] font-semibold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-coffee disabled:opacity-70 sm:w-auto sm:px-12"
                    >
                      {state === "sending" ? (
                        <>
                          <Spinner className="h-4 w-4" /> Sending…
                        </>
                      ) : (
                        "Send message"
                      )}
                    </button>
                    {state === "error" && (
                      <p className="mt-3 text-sm text-coffee">{errorMsg}</p>
                    )}
                  </div>
                </form>
              )}
            </section>
          </Reveal>

          {/* help topics */}
          <Reveal delay={0.1}>
            <aside className="rounded-[2rem] bg-sand/50 p-7 ring-1 ring-ink/5">
              <h2 className="font-display text-2xl text-ink">Quick help</h2>
              <p className="mt-2 text-sm text-ink/60">
                Most questions are answered in our FAQ — these are the popular ones:
              </p>
              <ul className="mt-5 space-y-2.5">
                {TOPICS.map((t) => (
                  <li key={t.label}>
                    <Link
                      to={`${t.to}#topics`}
                      className="group flex items-center justify-between rounded-2xl bg-white/70 px-5 py-4 text-sm font-medium text-ink ring-1 ring-ink/5 transition-all duration-300 hover:-translate-y-0.5 hover:ring-coffee/40"
                    >
                      {t.label}
                      <span className="text-coffee transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl bg-espresso p-6 text-center">
                <p className="font-display text-lg italic text-cream">
                  “Spin in Style — and if you ever stop mid-twirl, we're here.”
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-taupe">
                  The Maree Care Team
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </Page>
  );
}
