import { motion } from 'framer-motion';
import { byId, EGP, FREE_OVER } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';
import { Thumb } from './Marks.jsx';

export function Stepper({ value, onDec, onInc, small = false }) {
  const btn = small
    ? 'h-8 w-8 text-base transition-colors duration-300 hover:bg-panel'
    : 'h-full min-h-[46px] w-11 text-[1.1rem] transition-colors duration-300 hover:bg-panel';
  return (
    <div className="inline-flex items-center overflow-hidden rounded-full border border-line">
      <button type="button" className={btn} aria-label="Decrease quantity" onClick={onDec}>
        −
      </button>
      <span className={`text-center font-extrabold ${small ? 'min-w-[24px] text-[0.88rem]' : 'min-w-[34px]'}`}>
        {value}
      </span>
      <button type="button" className={btn} aria-label="Increase quantity" onClick={onInc}>
        +
      </button>
    </div>
  );
}

export function CartLine({ item }) {
  const { setQty, removeFromCart } = useStore();
  const p = byId(item.id);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: [0.22, 0.8, 0.24, 1] }}
      className="grid grid-cols-[76px_1fr_auto] gap-4 border-b border-line py-4 max-[480px]:grid-cols-[58px_1fr_auto] max-[480px]:gap-[0.7rem]"
    >
      <Thumb product={p} />
      <div>
        <p className="font-serif text-[1.05rem] font-semibold leading-[1.25]">{p.name}</p>
        <p className="text-[0.8rem] text-muted">
          {p.shade} · Size {item.size}
        </p>
        <div className="mt-[0.55rem] flex flex-wrap items-center gap-[0.9rem] max-[480px]:gap-[0.55rem]">
          <Stepper
            small
            value={item.qty}
            onDec={() => setQty(item.id, item.size, item.qty - 1)}
            onInc={() => setQty(item.id, item.size, item.qty + 1)}
          />
          <button
            type="button"
            className="border-b border-line pb-px text-[0.66rem] font-extrabold uppercase tracking-[0.2em] text-muted transition-colors hover:text-err"
            onClick={() => removeFromCart(item.id, item.size)}
          >
            Remove
          </button>
        </div>
      </div>
      <p className="whitespace-nowrap font-extrabold">{EGP(p.price * item.qty)}</p>
    </motion.div>
  );
}

export function SummaryLines() {
  const { cartSubtotal, cartShipping } = useStore();
  const row = 'flex justify-between text-muted';
  return (
    <div className="grid gap-[0.45rem] text-[0.94rem]">
      <div className={row}>
        <span>Subtotal</span>
        <span>{EGP(cartSubtotal)}</span>
      </div>
      <div className={row}>
        <span>Shipping</span>
        <span>{cartShipping === 0 ? 'Free' : EGP(cartShipping)}</span>
      </div>
      {cartShipping > 0 && (
        <div className={row}>
          <span>Free shipping over {EGP(FREE_OVER)}</span>
          <span>{EGP(FREE_OVER - cartSubtotal)} to go</span>
        </div>
      )}
      <div className="mt-[0.4rem] flex justify-between border-t border-line pt-[0.7rem] text-[1.08rem] font-extrabold text-ink">
        <span>Total</span>
        <span>{EGP(cartSubtotal + cartShipping)}</span>
      </div>
    </div>
  );
}

/* Compact item row used in checkout / success / admin order detail. */
export function OrderItemRow({ item }) {
  const p = byId(item.id);
  return (
    <div className="grid grid-cols-[54px_1fr_auto] items-center gap-[0.9rem] border-b border-line py-[0.55rem] max-[480px]:grid-cols-[46px_1fr_auto] max-[480px]:gap-[0.7rem]">
      <Thumb product={p} className="line-art !h-[60px] !w-[54px] max-[480px]:!h-[52px] max-[480px]:!w-[46px]" />
      <div>
        <p className="font-serif text-[0.95rem] font-semibold leading-[1.25]">{p.name}</p>
        <p className="text-[0.8rem] text-muted">
          Size {item.size} × {item.qty}
        </p>
      </div>
      <p className="whitespace-nowrap font-extrabold">{EGP(p.price * item.qty)}</p>
    </div>
  );
}
