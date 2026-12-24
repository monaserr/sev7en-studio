import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext.jsx';

const MARQUEE = [
  'Black on black',
  'Drop 07 — Tonal Series',
  'One winged seven',
  'Ships across Egypt',
  'Cash on delivery',
  'Tonal, not loud',
];

export default function Header() {
  const { cartCount, toggleTheme, setDrawerOpen, setSearchOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const go = (to) => {
    setMenuOpen(false);
    navigate(to);
  };

  return (
    <>
      <div
        className="overflow-hidden border-b border-line bg-bg py-[0.45rem]"
        aria-hidden="true"
      >
        <div className="marquee-track text-[0.64rem] font-bold uppercase tracking-[0.32em] text-muted">
          {[0, 1].map((copy) => (
            <span key={copy} className="!p-0">
              {MARQUEE.map((t) => (
                <span key={t}>{t} ✦</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-[60] grid grid-cols-[1fr_auto_1fr] items-center border-b border-line bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] px-[clamp(1.2rem,4vw,3.5rem)] py-4 backdrop-blur-[14px]">
        <nav className="flex gap-8 max-[820px]:hidden" aria-label="Primary">
          <Link className="nav-link" to="/shop">Shop</Link>
          <Link className="nav-link" to="/?section=collections">Collections</Link>
          <Link className="nav-link" to="/?section=about">About</Link>
        </nav>

        <Link
          to="/"
          aria-label="SEV7EN STUDIO home"
          className="col-start-2 pl-[0.42em] font-serif text-[1.55rem] font-semibold tracking-[0.42em] max-[480px]:text-[1.25rem]"
        >
          SEV<span className="seven">7</span>EN
        </Link>

        <div className="col-start-3 flex items-center justify-end gap-[0.4rem]">
          <button
            type="button"
            className="icon-btn"
            aria-label="Toggle light and dark theme"
            title="Theme"
            onClick={toggleTheme}
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none" />
            </svg>
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Search products"
            onClick={() => setSearchOpen(true)}
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.8-3.8" />
            </svg>
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Open cart"
            onClick={() => setDrawerOpen(true)}
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M5 8h14l-1.2 12H6.2L5 8z" />
              <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" />
            </svg>
            <motion.span
              key={cartCount}
              initial={{ scale: 1.45 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, ease: [0.22, 0.8, 0.24, 1] }}
              className="absolute right-0 top-[2px] grid h-[17px] min-w-[17px] place-items-center rounded-full bg-ink px-1 text-[0.62rem] font-extrabold text-bg"
            >
              {cartCount}
            </motion.span>
          </button>
          <button
            type="button"
            className="icon-btn hidden max-[820px]:grid"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 7h18M3 12h18M3 17h18" />
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 0.8, 0.24, 1] }}
              className="col-span-full mt-[0.8rem] overflow-hidden border-t border-line"
            >
              <div className="flex flex-col pb-[0.4rem] pt-[0.8rem]">
                {[
                  ['Shop', '/shop'],
                  ['Collections', '/?section=collections'],
                  ['About', '/?section=about'],
                  ['Studio Admin', '/admin'],
                ].map(([label, to]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => go(to)}
                    className="border-b border-line py-[0.7rem] text-left text-[0.75rem] font-bold uppercase tracking-[0.26em]"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
