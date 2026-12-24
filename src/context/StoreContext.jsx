import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { byId, SEED_ORDERS, shippingFor } from '../data/products.js';

const StoreContext = createContext(null);

// localStorage persistence (same keys as the original build)
const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem('sev7en-' + key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem('sev7en-' + key, JSON.stringify(value));
    } catch {
      /* storage unavailable — the store still works in memory */
    }
  },
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => store.get('cart', [])); // {id,size,qty}
  const [orders, setOrders] = useState(() => {
    const saved = store.get('orders', null);
    if (saved) return saved;
    store.set('orders', SEED_ORDERS);
    return SEED_ORDERS;
  });
  const [theme, setTheme] = useState(() => store.get('theme', 'dark'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [lastOrder, setLastOrder] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => store.set('cart', cart), [cart]);
  useEffect(() => store.set('orders', orders), [orders]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    store.set('theme', theme);
  }, [theme]);

  // lock body scroll while drawer / search overlay is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen || searchOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, searchOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 2600);
  }, []);

  const addToCart = useCallback(
    (id, size, qty = 1) => {
      setCart((prev) => {
        const found = prev.find((i) => i.id === id && i.size === size);
        if (found) {
          return prev.map((i) =>
            i === found ? { ...i, qty: Math.min(9, i.qty + qty) } : i,
          );
        }
        return [...prev, { id, size, qty }];
      });
      toast(`${byId(id).name} (${size}) added to cart`);
      setDrawerOpen(true);
    },
    [toast],
  );

  const setQty = useCallback((id, size, qty) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => !(i.id === id && i.size === size))
        : prev.map((i) =>
            i.id === id && i.size === size ? { ...i, qty: Math.min(9, qty) } : i,
          ),
    );
  }, []);

  const removeFromCart = useCallback(
    (id, size) => {
      setQty(id, size, 0);
      toast('Removed from cart');
    },
    [setQty, toast],
  );

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      toast(next === 'light' ? 'Bone white — light theme' : 'Back to black');
      return next;
    });
  }, [toast]);

  const placeOrder = useCallback(
    ({ customer, email, phone, address, city, notes, pay }) => {
      const subtotal = cart.reduce((s, i) => s + byId(i.id).price * i.qty, 0);
      const shipping = shippingFor(subtotal);
      const order = {
        id: 'SV7-' + (1043 + orders.length),
        date: new Date().toISOString().slice(0, 10),
        customer,
        email,
        phone,
        address,
        city,
        notes,
        pay,
        status: 'Pending',
        items: cart.map((i) => ({ ...i })),
        shipping,
        total: subtotal + shipping,
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      setLastOrder(order);
      return order;
    },
    [cart, orders.length],
  );

  const updateOrderStatus = useCallback(
    (orderId, status) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o)),
      );
      toast(`${orderId} marked ${status}`);
    },
    [toast],
  );

  const value = useMemo(() => {
    const cartCount = cart.reduce((s, i) => s + i.qty, 0);
    const cartSubtotal = cart.reduce((s, i) => s + byId(i.id).price * i.qty, 0);
    return {
      cart,
      cartCount,
      cartSubtotal,
      cartShipping: shippingFor(cartSubtotal),
      orders,
      theme,
      toggleTheme,
      drawerOpen,
      setDrawerOpen,
      searchOpen,
      setSearchOpen,
      toastMsg,
      toast,
      addToCart,
      setQty,
      removeFromCart,
      placeOrder,
      updateOrderStatus,
      lastOrder,
    };
  }, [
    cart,
    orders,
    theme,
    toggleTheme,
    drawerOpen,
    searchOpen,
    toastMsg,
    toast,
    addToCart,
    setQty,
    removeFromCart,
    placeOrder,
    updateOrderStatus,
    lastOrder,
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
