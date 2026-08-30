// Maree — API client for the Express backend.

const BASE = "/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return data;
}

function qs(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "" && value !== "all") {
      search.set(key, value);
    }
  });
  const str = search.toString();
  return str ? `?${str}` : "";
}

export const api = {
  getProducts: (params) => request(`/products${qs(params)}`),
  getProduct: (id) => request(`/products/${encodeURIComponent(id)}`),
  getCategories: () => request(`/categories`),
  getReviews: () => request(`/reviews`),
  placeOrder: (payload) =>
    request(`/orders`, { method: "POST", body: JSON.stringify(payload) }),
  getOrder: (id) => request(`/orders/${encodeURIComponent(id)}`),
  submitContact: (payload) =>
    request(`/contact`, { method: "POST", body: JSON.stringify(payload) }),
  subscribe: (email) =>
    request(`/newsletter`, { method: "POST", body: JSON.stringify({ email }) }),
};

export const formatPrice = (n) => `Rs. ${Number(n).toLocaleString("en-PK")}`;

export const FREE_DELIVERY_THRESHOLD = 4999;
export const DELIVERY_FEE = 250;
