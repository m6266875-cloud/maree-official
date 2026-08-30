import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../context/StoreContext";
import {
  BagIcon,
  CloseIcon,
  HeartIcon,
  InstagramIcon,
  MenuIcon,
  SearchIcon,
  WhatsAppIcon,
} from "./icons";
import { EASE } from "./ui";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/skirts", label: "Skirts" },
  { to: "/frocks", label: "Frocks" },
  { to: "/about", label: "About" },
  { to: "/help", label: "Help" },
  { to: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const { cartCount, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const submitSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setMenuOpen(false);
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
    setQuery("");
  };

  const linkCls = ({ isActive }) =>
    `relative text-[12.5px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 hover:text-coffee ${
      isActive ? "text-coffee" : "text-ink/75"
    }`;

  return (
    <>
      {/* announcement bar */}
      <div className="bg-ink text-cream">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-[10.5px] font-medium uppercase tracking-[0.22em] sm:text-[11px]">
          <span className="text-taupe">✦</span>
          <span className="truncate">
            Free delivery on orders above Rs. 4,999 · Cash on Delivery nationwide
          </span>
          <span className="hidden text-taupe sm:inline">✦</span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-500 ${
          scrolled
            ? "border-ink/8 bg-cream/85 shadow-[0_12px_40px_-20px_rgba(23,19,14,0.18)] backdrop-blur-xl"
            : "border-transparent bg-cream/60 backdrop-blur-sm"
        }`}
      >
        <nav className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-4 sm:px-6 lg:px-8">
          {/* left — mobile burger + desktop links */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="-ml-2 grid h-10 w-10 place-items-center rounded-full transition hover:bg-sand/70 lg:hidden"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
            <div className="hidden items-center gap-6 lg:flex">
              {LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} className={linkCls} end={l.to === "/"}>
                  {l.label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* center — logo */}
          <Link to="/" className="group flex flex-col items-center leading-none" aria-label="Maree home">
            <span className="font-display text-[26px] tracking-[0.02em] sm:text-[30px]">
              Maree
            </span>
            <span className="mt-1 text-[8.5px] font-medium uppercase tracking-[0.42em] text-coffee/80 transition group-hover:text-coffee">
              Spin in Style
            </span>
          </Link>

          {/* right — icons */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-1">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen((v) => !v)}
              className={`grid h-10 w-10 place-items-center rounded-full transition hover:bg-sand/70 ${searchOpen ? "bg-sand/80" : ""}`}
            >
              <SearchIcon className="h-[19px] w-[19px]" />
            </button>
            <Link
              to="/shop?at=wishlist"
              aria-label="Wishlist"
              className="relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-sand/70"
            >
              <HeartIcon className="h-[19px] w-[19px]" />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-coffee text-[9px] font-semibold text-cream">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              aria-label="Shopping bag"
              className="relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-sand/70"
            >
              <BagIcon className="h-[19px] w-[19px]" />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-coffee text-[9px] font-semibold text-cream"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>
          </div>
        </nav>

        {/* search panel */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="overflow-hidden border-t border-ink/5 bg-cream-50/95 backdrop-blur"
            >
              <form onSubmit={submitSearch} className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-5 sm:px-6">
                <SearchIcon className="h-5 w-5 shrink-0 text-taupe" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search skirts, frocks, fabrics…"
                  className="w-full bg-transparent font-display text-lg italic text-ink placeholder:text-ink/35 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-espresso"
                >
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col bg-cream lg:hidden"
          >
            <div className="flex items-center justify-between px-4 py-4">
              <span className="font-display text-2xl">Maree</span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-sand/70"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={submitSearch} className="mx-4 mt-2 flex items-center gap-3 rounded-full border border-ink/10 bg-white/70 px-5 py-3">
              <SearchIcon className="h-[18px] w-[18px] text-taupe" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the collection…"
                className="w-full bg-transparent text-sm focus:outline-none"
              />
            </form>

            <nav className="mt-6 flex flex-1 flex-col gap-1 overflow-y-auto px-6">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.45, ease: EASE }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block border-b border-ink/6 py-4 font-display text-3xl transition-colors ${
                        isActive ? "italic text-coffee" : "text-ink hover:text-coffee"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5, ease: EASE }}
              className="flex items-center justify-between px-6 py-6 text-ink/60"
            >
              <span className="text-[11px] uppercase tracking-[0.25em]">Spin in Style ✦</span>
              <span className="flex items-center gap-4">
                <InstagramIcon className="h-5 w-5" />
                <WhatsAppIcon className="h-5 w-5" />
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
