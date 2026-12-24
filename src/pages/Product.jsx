import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { byId, EGP, PRODUCTS } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { Stepper } from '../components/CartBits.jsx';
import { Photo } from '../components/Marks.jsx';

function Accordion({ items }) {
  const [open, setOpen] = useState(-1);
  return (
    <div className="mt-[2.2rem] max-w-[34rem] border-t border-line">
      {items.map(([head, body], i) => {
        const isOpen = open === i;
        return (
          <div key={head} className="border-b border-line">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full justify-between py-[1.05rem] text-left text-[0.7rem] font-extrabold uppercase tracking-[0.26em]"
            >
              {head}
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.4, ease: [0.22, 0.8, 0.24, 1] }}
                className="text-base leading-none"
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 0.8, 0.24, 1] }}
                  className="overflow-hidden text-[0.92rem] text-muted"
                >
                  <p className="pb-[1.1rem]">{body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default function Product() {
  const { id } = useParams();
  const product = byId(id);
  const { addToCart } = useStore();
  const [size, setSize] = useState(null);
  const [qty, setQtyLocal] = useState(1);
  const [sizeErr, setSizeErr] = useState('');
  const sizeRowRef = useRef(null);

  useEffect(() => {
    setSize(product?.cat === 'Caps' ? 'One size' : null);
    setQtyLocal(1);
    setSizeErr('');
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!product) return <Navigate to="/shop" replace />;
  const p = product;
  const sizes = p.cat === 'Caps' ? ['One size'] : ['S', 'M', 'L', 'XL'];
  const related = PRODUCTS.filter((x) => x.id !== p.id && x.cat === p.cat)
    .concat(PRODUCTS.filter((x) => x.id !== p.id && x.cat !== p.cat))
    .slice(0, 4);

  const add = () => {
    if (!size) {
      setSizeErr('Choose a size first — S, M, L or XL.');
      sizeRowRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    addToCart(p.id, size, qty);
  };

  return (
    <>
      <Link className="text-link mt-[1.6rem]" to="/shop">
        ← Back to shop
      </Link>

      <div className="grid grid-cols-2 items-start gap-[clamp(2rem,5vw,4.5rem)] pb-4 pt-8 max-[820px]:grid-cols-1">
        <div className="relative aspect-[4/4.7] overflow-hidden rounded-[24px] bg-card text-cardink">
          <Photo product={p} eager imgClassName="floaty" />
          {p.tag && <span className="p-tag !left-[1.2rem] !top-[1.2rem]">{p.tag}</span>}
        </div>

        <div>
          <p className="eyebrow">
            {p.cat.slice(0, -1)} — {p.shade}
          </p>
          <h2 className="mb-[0.4rem] mt-2 font-serif text-[clamp(2.2rem,4.5vw,3.4rem)] font-medium leading-[1.05]">
            {p.name}
          </h2>
          <p className="text-[1.25rem] font-extrabold">{EGP(p.price)}</p>
          <p className="mb-[1.8rem] mt-[1.2rem] max-w-[30rem] text-muted">{p.desc}</p>

          <p className="mb-[0.7rem] flex max-w-[30rem] justify-between text-[0.66rem] font-extrabold uppercase tracking-[0.28em] text-muted">
            <span>Size</span>
            <span>{p.cat === 'Caps' ? 'Adjustable strap' : 'True to size'}</span>
          </p>
          <div ref={sizeRowRef} className="flex flex-wrap gap-[0.55rem]">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={s === size}
                onClick={() => {
                  setSize(s);
                  setSizeErr('');
                }}
                className={`min-w-[56px] rounded-xl border px-4 py-[0.8rem] font-extrabold tracking-[0.1em] transition-all duration-300 ease-sev ${
                  s === size
                    ? 'border-ink bg-ink text-bg'
                    : 'border-line hover:border-ink'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <p role="alert" className="mt-2 min-h-[1.4rem] text-[0.85rem] text-err">
            {sizeErr}
          </p>

          <div className="mt-[0.6rem] flex flex-wrap items-stretch gap-[0.9rem]">
            <Stepper
              value={qty}
              onDec={() => setQtyLocal((q) => Math.max(1, q - 1))}
              onInc={() => setQtyLocal((q) => Math.min(9, q + 1))}
            />
            <button type="button" className="btn btn-solid min-w-[200px] flex-1" onClick={add}>
              Add to cart — {EGP(p.price * qty)}
            </button>
          </div>

          <div className="mt-[1.4rem] flex flex-wrap gap-[1.4rem] text-[0.66rem] font-extrabold uppercase tracking-[0.22em] text-muted">
            <span>Ships in 48h</span>
            <span>Cash on delivery</span>
            <span>14-day exchange</span>
            <span>{p.stock <= 10 ? `Only ${p.stock} left` : 'In stock'}</span>
          </div>

          <Accordion
            items={[
              [
                'Fabric & fit',
                p.cat === 'Caps'
                  ? 'Matte cotton twill, unstructured six-panel crown, adjustable strap with matte buckle.'
                  : 'Premium heavyweight cotton, garment-dyed black, pre-shrunk. Relaxed through the body — take your usual size, or size down for a cleaner line.',
              ],
              [
                'The winged seven',
                'Embroidered tone-on-tone at the back in thread matched to the cloth. No chest logo, no print — the mark is for the wearer, not the room.',
              ],
              [
                'Shipping & exchange',
                'Delivery across Egypt in 2–4 working days, EGP 80 flat, free over EGP 3,000. Exchanges within 14 days with tags on and unworn.',
              ],
            ]}
          />
        </div>
      </div>

      <div className="mb-[1.6rem] mt-[clamp(3rem,7vh,5rem)] flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Same shade family</p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,4.6vw,3.4rem)] font-medium leading-[1.05] tracking-[0.02em]">
            PAIRS QUIETLY WITH
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-[1.1rem] pb-16 max-[1024px]:grid-cols-3 max-[820px]:grid-cols-2 max-[480px]:gap-[0.7rem]">
        {related.map((r) => (
          <ProductCard key={r.id} product={r} />
        ))}
      </div>
    </>
  );
}
