import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { EGP, PRODUCTS } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';
import { CartLine, SummaryLines } from './CartBits.jsx';
import { Thumb } from './Marks.jsx';

const EASE = [0.22, 0.8, 0.24, 1];

export function CartDrawer() {
  const { cart, cartCount, drawerOpen, setDrawerOpen } = useStore();
  const navigate = useNavigate();
  const close = () => setDrawerOpen(false);
  const go = (to) => {
    close();
    navigate(to);
  };

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[80] bg-black/[0.62] backdrop-blur-[3px]"
            onClick={close}
          />
          <motion.aside
            initial={{ x: '105%' }}
            animate={{ x: 0 }}
            exit={{ x: '105%' }}
            transition={{ duration: 0.6, ease: EASE }}
            aria-label="Cart drawer"
            className="fixed right-0 top-0 z-[90] flex h-[100dvh] w-[min(430px,94vw)] flex-col border-l border-line bg-bg2 shadow-[-30px_0_60px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-[1.3rem]">
              <h3 className="text-[0.78rem] font-extrabold tracking-[0.3em]">
                YOUR CART {cartCount ? `(${cartCount})` : ''}
              </h3>
              <button type="button" className="icon-btn" aria-label="Close cart" onClick={close}>
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-[1.2rem]">
              {cart.length === 0 ? (
                <div className="px-4 py-[4.5rem] text-center text-muted">
                  <h3 className="mb-[0.6rem] font-serif text-[1.9rem] font-medium text-ink">
                    Nothing here yet.
                  </h3>
                  <p>Black goes with everything — start with one piece.</p>
                  <button type="button" className="btn btn-solid mt-[1.6rem]" onClick={() => go('/shop')}>
                    Shop the drop
                  </button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cart.map((item) => (
                    <CartLine key={`${item.id}-${item.size}`} item={item} />
                  ))}
                </AnimatePresence>
              )}
            </div>
            {cart.length > 0 && (
              <div className="grid gap-[0.8rem] border-t border-line px-6 py-[1.3rem]">
                <SummaryLines />
                <button type="button" className="btn btn-solid w-full" onClick={() => go('/checkout')}>
                  Checkout
                </button>
                <button
                  type="button"
                  className="text-link justify-self-center"
                  onClick={() => go('/cart')}
                >
                  View full cart
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [searchOpen]);

  const q = query.trim().toLowerCase();
  const hits = q
    ? PRODUCTS.filter((p) =>
        `${p.name} ${p.cat} ${p.shade}`.toLowerCase().includes(q),
      )
    : PRODUCTS.slice(0, 4);

  const close = () => setSearchOpen(false);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[95] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] px-4 py-[clamp(1rem,6vh,4rem)] backdrop-blur-[10px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mx-auto flex max-h-[86dvh] max-w-[720px] flex-col overflow-hidden rounded-[22px] border border-line bg-bg2"
          >
            <div className="flex items-center gap-4 border-b border-line px-[1.4rem] py-[1.2rem]">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" className="flex-none">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.8-3.8" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pieces — try “hoodie” or “onyx”"
                aria-label="Search products"
                className="min-w-0 flex-1 bg-transparent font-serif text-[1.35rem] text-ink outline-none placeholder:text-muted"
              />
              <button type="button" className="icon-btn" aria-label="Close search" onClick={close}>
                ✕
              </button>
            </div>
            <div className="overflow-y-auto p-[0.8rem]">
              {!q && <p className="eyebrow px-[0.7rem] py-[0.6rem]">New arrivals</p>}
              {hits.length ? (
                hits.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="grid w-full grid-cols-[64px_1fr_auto] items-center gap-4 rounded-[14px] p-[0.7rem] text-left transition-colors duration-300 hover:bg-panel"
                    onClick={() => {
                      close();
                      navigate(`/product/${p.id}`);
                    }}
                  >
                    <Thumb product={p} className="line-art !h-[70px] !w-16" />
                    <span>
                      <span className="font-serif text-[1.05rem] font-semibold leading-[1.25]">
                        {p.name}
                      </span>
                      <br />
                      <span className="text-[0.8rem] text-muted">
                        {p.cat.slice(0, -1)} · {p.shade}
                      </span>
                    </span>
                    <span className="whitespace-nowrap font-extrabold">{EGP(p.price)}</span>
                  </button>
                ))
              ) : (
                <p className="p-[2.2rem] text-center text-muted">
                  Nothing in that shade. Try “hoodie”, “onyx” or “cap”.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Toast() {
  const { toastMsg } = useStore();
  return (
    <AnimatePresence>
      {toastMsg && (
        <motion.div
          role="status"
          initial={{ x: '-50%', y: '140%' }}
          animate={{ x: '-50%', y: 0 }}
          exit={{ x: '-50%', y: '140%' }}
          transition={{ duration: 0.55, ease: EASE }}
          className="fixed bottom-[1.6rem] left-1/2 z-[120] max-w-[92vw] rounded-full bg-ink px-[1.7rem] py-[0.9rem] text-center text-[0.78rem] font-extrabold tracking-[0.14em] text-bg shadow-[0_18px_40px_rgba(0,0,0,0.4)]"
        >
          {toastMsg}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
