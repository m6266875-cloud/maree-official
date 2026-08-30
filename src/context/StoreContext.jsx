import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { FREE_DELIVERY_THRESHOLD, DELIVERY_FEE } from "../api";

// ── storage helpers ───────────────────────────────────────────
const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
};

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load("maree-cart", []));
  const [wishlist, setWishlist] = useState(() => load("maree-wishlist", []));
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  useEffect(() => save("maree-cart", cart), [cart]);
  useEffect(() => save("maree-wishlist", wishlist), [wishlist]);

  const notify = useCallback((message, tone = "default") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    timers.current[id] = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      delete timers.current[id];
    }, 2600);
  }, []);

  useEffect(() => {
    const map = timers.current;
    return () => Object.values(map).forEach(clearTimeout);
  }, []);

  // ── cart ────────────────────────────────────────────────────
  const addToCart = useCallback(
    (product, size, qty = 1, silent = false) => {
      const chosen = size || product.sizes[Math.floor(product.sizes.length / 2)];
      const key = `${product.id}__${chosen}`;
      let added = false;
      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, qty: Math.min(10, i.qty + qty) } : i
          );
        }
        added = true;
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            image: product.image,
            price: product.price,
            size: chosen,
            qty: Math.min(10, qty),
          },
        ];
      });
      if (!silent) notify(`${product.name} · Size ${chosen} added to bag`);
    },
    [notify]
  );

  const updateQty = useCallback((key, delta) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.key === key ? { ...i, qty: Math.max(1, Math.min(10, i.qty + delta)) } : i
        )
    );
  }, []);

  const removeItem = useCallback((key) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  // ── derived cart values ─────────────────────────────────────
  const cartCount = cart.reduce((a, i) => a + i.qty, 0);
  const subtotal = cart.reduce((a, i) => a + i.price * i.qty, 0);
  const delivery = cart.length === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  const freeDeliveryGap = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  // ── wishlist ────────────────────────────────────────────────
  const toggleWishlist = useCallback(
    (productId) => {
      let removed = false;
      setWishlist((prev) => {
        if (prev.includes(productId)) {
          removed = true;
          return prev.filter((id) => id !== productId);
        }
        return [...prev, productId];
      });
      if (removed) notify("Removed from wishlist");
    },
    [notify]
  );

  const isWishlisted = useCallback((id) => wishlist.includes(id), [wishlist]);

  const value = {
    cart,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    cartCount,
    subtotal,
    delivery,
    total,
    freeDeliveryGap,
    wishlist,
    toggleWishlist,
    isWishlisted,
    toasts,
    notify,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
};
