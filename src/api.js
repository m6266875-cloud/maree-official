// ─────────────────────────────────────────────────────────────
// Maree — local data layer (frontend-only).
// No backend, no database, no fetch. Everything resolves from
// the static catalogue in ./data/products.js, and orders /
// messages / subscribers persist in localStorage.
//
// The API surface stays promise-based so pages keep their
// existing loading + error states.
// ─────────────────────────────────────────────────────────────

import { products, categories, reviews } from "./data/products";

export const FREE_DELIVERY_THRESHOLD = 4999;
export const DELIVERY_FEE = 250;

export const formatPrice = (n) => `Rs. ${Number(n).toLocaleString("en-PK")}`;

const round2 = (n) => Math.round(n * 100) / 100;

/** Simulates a tiny async tick so skeleton states still render smoothly. */
const resolve = (value, ms = 120) =>
  new Promise((res) => setTimeout(() => res(value), ms));

const fail = (message, status = 400) => {
  const error = new Error(message);
  error.status = status;
  return Promise.reject(error);
};

// ── localStorage helpers ──────────────────────────────────────
const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — keep going */
  }
};

const ORDERS_KEY = "maree-orders";
const MESSAGES_KEY = "maree-messages";
const SUBSCRIBERS_KEY = "maree-subscribers";

// ── query helpers ─────────────────────────────────────────────
const matchCategory = (product, filter) => {
  if (!filter) return true;
  const f = String(filter).toLowerCase();
  const slug = product.category.toLowerCase();
  return slug === f || `${slug}s` === f;
};

const sortProducts = (list, sort) => {
  const sorted = [...list];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "newest":
      return sorted.sort(
        (a, b) => (b.tags.includes("new") ? 1 : 0) - (a.tags.includes("new") ? 1 : 0)
      );
    default:
      return sorted;
  }
};

const clone = (value) => JSON.parse(JSON.stringify(value));

// ── public API ────────────────────────────────────────────────
export const api = {
  /**
   * Supports: search, category, min, max, sort, tag (csv),
   * featured, ids (csv), limit — same contract as before.
   */
  getProducts(params = {}) {
    const { search, category, min, max, sort, tag, featured, ids, limit } = params;

    let list = [...products];

    if (category) list = list.filter((p) => matchCategory(p, category));

    if (search) {
      const q = String(search).trim().toLowerCase();
      if (q) {
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.fabric.toLowerCase().includes(q)
        );
      }
    }

    if (min !== undefined && min !== null && min !== "")
      list = list.filter((p) => p.price >= Number(min));
    if (max !== undefined && max !== null && max !== "")
      list = list.filter((p) => p.price <= Number(max));

    if (tag) {
      const tags = String(tag)
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);
      if (tags.length)
        list = list.filter((p) => p.tags.some((t) => tags.includes(t.toLowerCase())));
    }

    if (featured === "true" || featured === true)
      list = list.filter((p) => p.tags.includes("featured"));

    if (ids) {
      const wanted = String(ids).split(",");
      list = list.filter((p) => wanted.includes(p.id));
    }

    list = sortProducts(list, sort);

    const total = list.length;
    if (limit) list = list.slice(0, Math.max(1, Number(limit)));

    return resolve({ products: clone(list), total, count: list.length });
  },

  getProduct(id) {
    const product = products.find((p) => p.id === id);
    if (!product) return fail("Product not found", 404);
    return resolve({ product: clone(product) });
  },

  getCategories() {
    const withCounts = categories.map((c) => {
      const inCat = products.filter((p) => matchCategory(p, c.slug));
      return {
        ...c,
        count: inCat.length,
        priceFrom: inCat.length ? Math.min(...inCat.map((p) => p.price)) : 0,
      };
    });
    return resolve({ categories: withCounts });
  },

  getReviews() {
    const averageRating = round2(
      reviews.reduce((a, r) => a + r.rating, 0) / reviews.length
    );
    return resolve({ reviews: clone(reviews), averageRating, total: reviews.length });
  },

  /** Validates and stores the order locally, returning the same shape as before. */
  placeOrder(payload = {}) {
    const { customer, items, paymentMethod = "cod" } = payload;

    if (!customer || !Array.isArray(items) || items.length === 0)
      return fail("Customer details and cart items are required.");

    const name = String(customer.name || "").trim();
    const phone = String(customer.phone || "").trim();
    const email = String(customer.email || "").trim();
    const address = String(customer.address || "").trim();
    const city = String(customer.city || "").trim();

    if (name.length < 3) return fail("Please enter your full name.");
    if (!/^\+?\d[\d\s-]{9,14}$/.test(phone))
      return fail("Please enter a valid phone number.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return fail("Please enter a valid email address.");
    if (address.length < 8) return fail("Please enter your complete address.");
    if (city.length < 2) return fail("Please enter your city.");

    // Resolve prices from the catalogue rather than trusting the cart.
    const resolvedItems = [];
    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return fail(`Product not found: ${item.productId}`);
      const qty = Math.max(1, Math.min(10, Number(item.qty) || 1));
      const size = String(item.size || "").trim() || product.sizes[0];
      if (!product.sizes.includes(size))
        return fail(`Invalid size for ${product.name}.`);
      resolvedItems.push({
        productId: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        size,
        qty,
        unitPrice: product.price,
        lineTotal: round2(product.price * qty),
      });
    }

    const subtotal = round2(resolvedItems.reduce((a, i) => a + i.lineTotal, 0));
    const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = round2(subtotal + delivery);

    const stored = read(ORDERS_KEY, []);
    const order = {
      id: `MR-${100001 + stored.length}`,
      placedAt: new Date().toISOString(),
      status: "Confirmed",
      paymentMethod: paymentMethod === "cod" ? "Cash on Delivery" : paymentMethod,
      customer: {
        name,
        phone,
        email,
        address,
        city,
        postalCode: String(customer.postalCode || "").trim(),
      },
      items: resolvedItems,
      pricing: {
        subtotal,
        delivery,
        total,
        currency: "PKR",
        freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
        deliveryFee: DELIVERY_FEE,
      },
      deliveryEstimate: "3–5 working days",
    };

    write(ORDERS_KEY, [order, ...stored].slice(0, 30));

    return resolve({ order, totalText: formatPrice(total) }, 450);
  },

  getOrder(id) {
    const order = read(ORDERS_KEY, []).find((o) => o.id === id);
    if (!order) return fail("Order not found", 404);
    return resolve({ order });
  },

  submitContact(payload = {}) {
    const { name, email, subject, message } = payload;
    if (!name || !email || !message)
      return fail("Name, email and message are required.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim()))
      return fail("Please enter a valid email address.");

    const stored = read(MESSAGES_KEY, []);
    const entry = {
      id: `MSG-${stored.length + 1}`,
      name: String(name).slice(0, 120),
      email: String(email).slice(0, 160),
      subject: String(subject || "General").slice(0, 160),
      message: String(message).slice(0, 2000),
      receivedAt: new Date().toISOString(),
    };
    write(MESSAGES_KEY, [entry, ...stored].slice(0, 30));

    return resolve({ status: "received", id: entry.id }, 450);
  },

  subscribe(email) {
    const value = String(email || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return fail("Please enter a valid email address.");

    const stored = read(SUBSCRIBERS_KEY, []);
    if (!stored.some((s) => s.email === value))
      write(SUBSCRIBERS_KEY, [...stored, { email: value, at: new Date().toISOString() }]);

    return resolve({ status: "subscribed", email: value }, 400);
  },
};
