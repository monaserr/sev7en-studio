import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EGP } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';
import { OrderItemRow } from '../components/CartBits.jsx';
import { Winged7 } from '../components/Marks.jsx';

export default function Success() {
  const { lastOrder: order } = useStore();
  if (!order) return <Navigate to="/shop" replace />;

  return (
    <div className="mx-auto max-w-[720px] pb-20 pt-[clamp(3rem,8vh,5rem)] text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 0.8, 0.24, 1] }}
        className="mb-[1.8rem] grid place-items-center"
      >
        <Winged7 width={150} />
      </motion.div>
      <p className="eyebrow">Order confirmed</p>
      <h2 className="font-serif text-[clamp(2.4rem,6vw,4rem)] font-medium leading-[1.05]">
        Black, <em className="font-normal italic">on its way.</em>
      </h2>
      <p className="my-[1.4rem] inline-block rounded-full border border-dashed border-muted px-[1.4rem] py-[0.6rem] text-[0.8rem] font-extrabold tracking-[0.24em]">
        ORDER {order.id}
      </p>
      <p className="muted">
        Thank you, {order.customer.split(' ')[0]}. We will call {order.phone} to confirm
        before dispatch to {order.city}.
        <br />
        Payment: {order.pay}.
      </p>

      <div className="summary-card mb-[2.2rem] mt-[1.6rem] text-left">
        <h3 className="text-[0.74rem] font-extrabold tracking-[0.3em]">YOUR PIECES</h3>
        <div>
          {order.items.map((item) => (
            <OrderItemRow key={`${item.id}-${item.size}`} item={item} />
          ))}
        </div>
        <div className="grid gap-[0.45rem] text-[0.94rem]">
          <div className="flex justify-between text-muted">
            <span>Shipping</span>
            <span>{order.shipping === 0 ? 'Free' : EGP(order.shipping)}</span>
          </div>
          <div className="mt-[0.4rem] flex justify-between border-t border-line pt-[0.7rem] text-[1.08rem] font-extrabold">
            <span>Total</span>
            <span>{EGP(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-[0.9rem]">
        <Link className="btn btn-solid" to="/shop">
          Continue shopping
        </Link>
        <Link className="btn btn-ghost" to="/">
          Back home
        </Link>
      </div>
    </div>
  );
}
