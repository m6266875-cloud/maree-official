import { Link } from "react-router-dom";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";

const shopLinks = [
  { to: "/skirts", label: "Skirts" },
  { to: "/frocks", label: "Frocks" },
  { to: "/shop?tag=new", label: "New Arrivals" },
  { to: "/shop?tag=bestseller", label: "Best Sellers" },
];

const helpLinks = [
  { to: "/faq", label: "FAQ" },
  { to: "/help", label: "Contact & Help" },
  { to: "/about", label: "Our Story" },
  { to: "/cart", label: "Shopping Bag" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div className="max-w-sm">
          <Link to="/" className="inline-flex flex-col leading-none">
            <span className="font-display text-3xl text-cream">Maree</span>
            <span className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.42em] text-taupe">
              Spin in Style
            </span>
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-cream/60">
            Elegant skirts &amp; frocks cut in soft, breathable fabrics — made in
            Pakistan, delivered with love. Every piece is made to twirl.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { icon: InstagramIcon, label: "Instagram" },
              { icon: FacebookIcon, label: "Facebook" },
              { icon: WhatsAppIcon, label: "WhatsApp" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-coffee hover:bg-coffee hover:text-cream"
              >
                <Icon className="h-[17px] w-[17px]" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">Shop</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {shopLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="transition-colors duration-300 hover:text-cream">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">Help</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {helpLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="transition-colors duration-300 hover:text-cream">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">Get in touch</h4>
          <ul className="mt-5 space-y-3 text-sm text-cream/60">
            <li>WhatsApp · +92 300 000 0000</li>
            <li>hello@maree.pk</li>
            <li>Lahore, Pakistan</li>
            <li>Mon – Sat · 10am – 7pm</li>
          </ul>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-cream/15 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-cream/70">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-taupe" />
            Cash on Delivery available
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-[12px] text-cream/45 sm:flex-row sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} Maree. All rights reserved.</span>
          <span className="flex items-center gap-2">
            Made with <span className="text-coffee">♥</span> in Pakistan
            <span className="hidden text-taupe sm:inline">·</span>
            <span className="italic text-taupe">Spin in Style</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
