import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CATS, PRODUCTS } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const catParam = searchParams.get('cat');
  const [activeCat, setActiveCat] = useState(
    CATS.includes(catParam) ? catParam : 'All',
  );
  const [sort, setSort] = useState('featured');

  // footer / collection-tile links arrive as /shop?cat=Tees etc.
  useEffect(() => {
    if (CATS.includes(catParam)) setActiveCat(catParam);
  }, [catParam]);

  const list = useMemo(() => {
    const filtered = PRODUCTS.filter(
      (p) => activeCat === 'All' || p.cat === activeCat,
    );
    if (sort === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price);
    if (sort === 'name') return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [activeCat, sort]);

  return (
    <>
      <div className="pb-[1.8rem] pt-[clamp(2.6rem,6vh,4rem)]">
        <p className="eyebrow">Drop 07 — Tonal Series</p>
        <h2 className="mt-[0.6rem] font-serif text-[clamp(2.8rem,7vw,5.2rem)] font-medium leading-none">
          SHOP
        </h2>
        <p className="mt-[0.8rem] max-w-[34rem] text-muted">
          Twelve pieces in black, and only black. Filter by family, sort as you like.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Category filter">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={c === activeCat}
              className={`chip ${c === activeCat ? 'active' : ''}`}
              onClick={() => setActiveCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-[0.7rem] text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-muted">
          Sort
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-line bg-panel px-4 py-[0.55rem] text-[0.92rem] normal-case tracking-normal text-ink outline-none transition-colors duration-300 focus:border-ink"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name A–Z</option>
          </select>
        </label>
      </div>

      <p className="my-[1.1rem] text-[0.82rem] text-muted">
        Showing {list.length} of {PRODUCTS.length} pieces
        {activeCat !== 'All' ? ` in ${activeCat}` : ''}
      </p>

      <motion.div
        layout
        className="grid grid-cols-4 gap-[1.1rem] pb-16 max-[1024px]:grid-cols-3 max-[820px]:grid-cols-2 max-[480px]:gap-[0.7rem]"
      >
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 0.8, 0.24, 1] }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
