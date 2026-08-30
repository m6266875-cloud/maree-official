// ─────────────────────────────────────────────────────────────
// Maree — Express API + static host (no database; in-memory)
// ─────────────────────────────────────────────────────────────
const path = require("path");
const fs = require("fs");
const express = require("express");
const cors = require("cors");
const { products, categories, reviews } = require("./data");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const FREE_DELIVERY_THRESHOLD = 4999;
const DELIVERY_FEE = 250;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const orders = []; // in-memory orders (lost on restart, by design)
const messages = []; // in-memory contact messages
const subscribers = []; // in-memory newsletter subscribers

const round2 = (n) => Math.round(n * 100) / 100;
const pk = (n) => `Rs. ${Number(n).toLocaleString("en-PK")}`;

// ── helpers ───────────────────────────────────────────────────
const matchCategory = (product, filter) => {
  if (!filter) return true;
  const f = String(filter).toLowerCase();
  const slug = product.category.toLowerCase();
  return slug === f || slug + "s" === f || product.category.toLowerCase() === f;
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

const publicProduct = (p) => ({
  id: p.id,
  name: p.name,
  category: p.category,
  price: p.price,
  compareAtPrice: p.compareAtPrice,
  image: p.image,
  description: p.description,
  fabric: p.fabric,
  lining: p.lining,
  care: p.care,
  fit: p.fit,
  length: p.length,
  sizes: p.sizes,
  tags: p.tags,
  rating: p.rating,
  reviewsCount: p.reviewsCount,
  stock: p.stock,
  details: p.details,
});

// ── routes ────────────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "Maree API", time: new Date().toISOString() });
});

app.get("/api/categories", (_req, res) => {
  const withCounts = categories.map((c) => ({
    ...c,
    count: products.filter((p) => matchCategory(p, c.slug)).length,
    priceFrom: Math.min(
      ...products.filter((p) => matchCategory(p, c.slug)).map((p) => p.price)
    ),
  }));
  res.json({ categories: withCounts });
});

app.get("/api/reviews", (_req, res) => {
  const avg = round2(reviews.reduce((a, r) => a + r.rating, 0) / reviews.length);
  res.json({ reviews, averageRating: avg, total: reviews.length });
});

// collections must be matched before :id
app.get("/api/products", (req, res) => {
  const {
    search,
    category,
    min,
    max,
    sort,
    tag,
    featured,
    ids,
  } = req.query;

  let list = [...products];

  if (category) list = list.filter((p) => matchCategory(p, category));
  if (search) {
    const q = String(search).trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q)
    );
  }
  if (min) list = list.filter((p) => p.price >= Number(min));
  if (max) list = list.filter((p) => p.price <= Number(max));
  if (tag) {
    const tags = String(tag).split(",").map((t) => t.trim().toLowerCase());
    list = list.filter((p) => p.tags.some((t) => tags.includes(t.toLowerCase())));
  }
  if (featured === "true") list = list.filter((p) => p.tags.includes("featured"));
  if (ids) {
    const wanted = String(ids).split(",");
    list = list.filter((p) => wanted.includes(p.id));
  }

  list = sortProducts(list, sort);

  const limit = req.query.limit ? Math.max(1, Number(req.query.limit)) : null;
  const total = list.length;
  if (limit) list = list.slice(0, limit);

  res.json({ products: list.map(publicProduct), total, count: list.length });
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found", id: req.params.id });
  }
  res.json({ product: publicProduct(product) });
});

// ── orders ────────────────────────────────────────────────────
app.post("/api/orders", (req, res) => {
  const {
    customer,
    items,
    paymentMethod = "cod",
  } = req.body || {};

  if (!customer || !items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Customer details and cart items are required." });
  }

  const name = String(customer.name || "").trim();
  const phone = String(customer.phone || "").trim();
  const email = String(customer.email || "").trim();
  const address = String(customer.address || "").trim();
  const city = String(customer.city || "").trim();

  if (name.length < 3) return res.status(400).json({ error: "Please enter your full name." });
  if (!/^\+?\d[\d\s-]{9,14}$/.test(phone))
    return res.status(400).json({ error: "Please enter a valid phone number." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ error: "Please enter a valid email address." });
  if (address.length < 8) return res.status(400).json({ error: "Please enter your complete address." });
  if (city.length < 2) return res.status(400).json({ error: "Please enter your city." });

  // Resolve prices from the catalogue — never trust the client.
  const resolved = [];
  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    if (!product)
      return res.status(400).json({ error: `Product not found: ${item.productId}` });
    const qty = Math.max(1, Math.min(10, Number(item.qty) || 1));
    const size = String(item.size || "").trim() || product.sizes[0];
    if (!product.sizes.includes(size))
      return res.status(400).json({ error: `Invalid size for ${product.name}.` });
    resolved.push({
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

  const subtotal = round2(resolved.reduce((a, i) => a + i.lineTotal, 0));
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = round2(subtotal + delivery);

  const order = {
    id: `MR-${100001 + orders.length}`,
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
    items: resolved,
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

  orders.unshift(order);
  res.status(201).json({ order, totalText: pk(total) });
});

app.get("/api/orders/:id", (req, res) => {
  const order = orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found", id: req.params.id });
  res.json({ order });
});

// ── contact ───────────────────────────────────────────────────
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !message)
    return res.status(400).json({ error: "Name, email and message are required." });
  const entry = {
    id: `MSG-${messages.length + 1}`,
    name: String(name).slice(0, 120),
    email: String(email).slice(0, 160),
    subject: String(subject || "General").slice(0, 160),
    message: String(message).slice(0, 2000),
    receivedAt: new Date().toISOString(),
  };
  messages.unshift(entry);
  res.status(201).json({ status: "received", id: entry.id });
});

app.post("/api/newsletter", (req, res) => {
  const email = String((req.body || {}).email || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ error: "Please enter a valid email address." });
  if (!subscribers.some((s) => s.email === email)) subscribers.push({ email, at: new Date().toISOString() });
  res.status(201).json({ status: "subscribed", email });
});

// ── unknown api route ─────────────────────────────────────────
app.use("/api", (_req, res) => res.status(404).json({ error: "Endpoint not found" }));

// ── static hosting of the built frontend ─────────────────────
const DIST = path.join(__dirname, "..", "dist");
if (fs.existsSync(DIST)) {
  app.use(express.static(DIST));
  app.get(/^\/(?!api\/).*/, (_req, res) => {
    res.sendFile(path.join(DIST, "index.html"));
  });
}

// ── error handler ─────────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error("[Maree] error:", err.message);
  res.status(500).json({ error: "Something went wrong on our side." });
});

app.listen(PORT, () => {
  console.log(`✦ Maree server running → http://localhost:${PORT}`);
  console.log(`  products: ${products.length} · categories: ${categories.length} · reviews: ${reviews.length}`);
});

module.exports = app;
