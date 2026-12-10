'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const StoreContext = createContext(null);

const KEY = 'loop-store-v1';

export default function StoreProvider({ children }) {
  const [cart, setCart] = useState({});
  const [wish, setWish] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (data && typeof data === 'object') {
          setCart(data.cart && typeof data.cart === 'object' ? data.cart : {});
          setWish(Array.isArray(data.wish) ? data.wish : []);
        }
      }
    } catch (e) {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ cart, wish }));
    } catch (e) {
      /* storage full or blocked */
    }
  }, [cart, wish, ready]);

  const value = useMemo(() => {
    const addToCart = (slug, qty = 1) =>
      setCart((c) => ({ ...c, [slug]: (c[slug] || 0) + qty }));
    const setQty = (slug, qty) =>
      setCart((c) => {
        const next = { ...c };
        if (qty <= 0) delete next[slug];
        else next[slug] = qty;
        return next;
      });
    const removeFromCart = (slug) =>
      setCart((c) => {
        const next = { ...c };
        delete next[slug];
        return next;
      });
    const clearCart = () => setCart({});
    const toggleWish = (slug) =>
      setWish((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug]));

    const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

    return {
      cart,
      wish,
      ready,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      toggleWish,
      cartCount,
      wishCount: wish.length,
      inWish: (slug) => wish.includes(slug),
    };
  }, [cart, wish, ready]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
