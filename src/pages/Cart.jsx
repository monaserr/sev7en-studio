import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useStore } from '../context/StoreContext.jsx';
import { CartLine, SummaryLines } from '../components/CartBits.jsx';

export default function Cart() {
  const { cart } = useStore();
  const navigate = useNavigate();

  return (
    <>
      <div className="pb-[1.8rem] pt-[clamp(2.6rem,6vh,4rem)]">
        <p className="eyebrow">Your selection</p>
        <h2 className="mt-[0.6rem] font-serif text-[clamp(2.8rem,7vw,5.2rem)] font-medium leading-none">
          CART
        </h2>
      </div>

      {cart.length === 0 ? (
        <div className="px-4 py-[4.5rem] text-center text-muted">
          <h3 className="mb-[0.6rem] font-serif text-[1.9rem] font-medium text-ink">
            Your cart is empty.
          </h3>
          <p>Twelve pieces, one colour. Pick your shade of black.</p>
          <Link className="btn btn-solid mt-[1.6rem]" to="/shop">
            Shop the drop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-[1.5fr_0.9fr] items-start gap-[clamp(2rem,5vw,4rem)] pb-[4.5rem] max-[820px]:grid-cols-1">
          <div>
            <AnimatePresence initial={false}>
              {cart.map((item) => (
                <CartLine key={`${item.id}-${item.size}`} item={item} />
              ))}
            </AnimatePresence>
          </div>
          <aside className="summary-card">
            <h3 className="text-[0.74rem] font-extrabold tracking-[0.3em]">ORDER SUMMARY</h3>
            <SummaryLines />
            <button
              type="button"
              className="btn btn-solid w-full"
              onClick={() => navigate('/checkout')}
            >
              Proceed to checkout
            </button>
            <Link className="text-link justify-self-start" to="/shop">
              ← Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </>
  );
}
