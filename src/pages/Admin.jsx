import { useState } from 'react';
import { EGP, orderTotal, PRODUCTS } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';
import { OrderItemRow } from '../components/CartBits.jsx';
import { Thumb } from '../components/Marks.jsx';

const STATUSES = ['Pending', 'Shipped', 'Delivered', 'Cancelled'];

export default function Admin() {
  const { orders, updateOrderStatus } = useStore();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const live = orders.filter((o) => o.status !== 'Cancelled');
  const revenue = live.reduce((s, o) => s + orderTotal(o), 0);
  const pending = orders.filter((o) => o.status === 'Pending').length;
  const pieces = live.reduce(
    (s, o) => s + o.items.reduce((a, i) => a + i.qty, 0),
    0,
  );
  const stats = [
    ['Revenue', EGP(revenue), 'excluding cancelled orders'],
    ['Orders', orders.length, `${pending} awaiting confirmation`],
    ['Pieces sold', pieces, 'across the tonal series'],
    [
      'Catalogue',
      `${PRODUCTS.length} pieces`,
      `${PRODUCTS.reduce((s, p) => s + p.stock, 0)} units in stock`,
    ],
  ];

  const order = orders.find((o) => o.id === selectedOrder);
  const kv = [
    ['Customer', order?.customer],
    ['Phone', order?.phone],
    ['Email', order?.email],
    ['City', order?.city],
    ['Payment', order?.pay],
    ['Date', order?.date],
  ];

  return (
    <>
      <div className="pb-[1.8rem] pt-[clamp(2.6rem,6vh,4rem)]">
        <p className="eyebrow">Studio back office</p>
        <h2 className="mt-[0.6rem] font-serif text-[clamp(2.8rem,7vw,5.2rem)] font-medium leading-none">
          ADMIN
        </h2>
        <p className="mt-[0.8rem] max-w-[34rem] text-muted">
          Orders, pieces and the state of the drop — at a glance.
        </p>
      </div>

      <div className="mb-[1.1rem] grid grid-cols-4 gap-[1.1rem] max-[1024px]:grid-cols-2 max-[480px]:gap-[0.7rem]">
        {stats.map(([label, value, sub]) => (
          <div key={label} className="rounded-[18px] border border-line bg-panel p-6">
            <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.28em] text-muted">
              {label}
            </p>
            <p className="mt-[0.4rem] font-serif text-[2.3rem] font-semibold leading-[1.15] max-[480px]:text-[1.7rem]">
              {value}
            </p>
            <p className="text-[0.82rem] text-muted">{sub}</p>
          </div>
        ))}
      </div>

      <div className="mb-[1.1rem] grid grid-cols-[1.35fr_1fr] items-start gap-[1.1rem] max-[820px]:grid-cols-1">
        <div className="admin-panel !mb-0">
          <h3 className="panel-title">ORDERS</h3>
          {orders.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setSelectedOrder(o.id)}
              className={`grid w-full grid-cols-[1fr_auto_auto] items-center gap-4 rounded-xl border-b border-line px-[0.8rem] py-[0.95rem] text-left transition-colors duration-300 hover:bg-bg2 max-[820px]:grid-cols-[1fr_auto] ${
                o.id === selectedOrder ? 'bg-bg2' : ''
              }`}
            >
              <span>
                <span className="font-extrabold tracking-[0.06em]">{o.id}</span>
                <br />
                <span className="text-[0.82rem] text-muted">
                  {o.customer} · {o.city} · {o.date}
                </span>
              </span>
              <span className={`badge ${o.status.toLowerCase()}`}>{o.status}</span>
              <span className="whitespace-nowrap font-extrabold max-[820px]:hidden">
                {EGP(orderTotal(o))}
              </span>
            </button>
          ))}
        </div>

        <div className="admin-panel !mb-0">
          {order ? (
            <>
              <h3 className="panel-title">ORDER {order.id}</h3>
              <dl className="mb-[1.2rem] grid grid-cols-[auto_1fr] gap-x-[1.4rem] gap-y-[0.45rem] text-[0.92rem]">
                {kv.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="pt-[0.2rem] text-[0.66rem] font-extrabold uppercase tracking-[0.22em] text-muted">
                      {k}
                    </dt>
                    <dd className="min-w-0 break-words">{v}</dd>
                  </div>
                ))}
                <dt className="pt-[0.2rem] text-[0.66rem] font-extrabold uppercase tracking-[0.22em] text-muted">
                  Total
                </dt>
                <dd>
                  <strong>{EGP(orderTotal(order))}</strong>
                </dd>
              </dl>
              <div>
                {order.items.map((item) => (
                  <OrderItemRow key={`${item.id}-${item.size}`} item={item} />
                ))}
              </div>
              <div className="mt-[1.2rem] flex flex-wrap items-center gap-[0.7rem]">
                <label className="eyebrow" htmlFor="statusSelect">
                  Status
                </label>
                <select
                  id="statusSelect"
                  value={order.status}
                  onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                  className="rounded-full border border-line bg-bg2 px-4 py-[0.6rem] text-ink outline-none"
                >
                  {STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <span className={`badge ${order.status.toLowerCase()}`}>{order.status}</span>
              </div>
            </>
          ) : (
            <>
              <h3 className="panel-title">ORDER DETAIL</h3>
              <p className="muted">Select an order to inspect it and update its status.</p>
            </>
          )}
        </div>
      </div>

      <div className="admin-panel mb-16">
        <h3 className="panel-title">PRODUCTS</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-[0.92rem]">
            <thead>
              <tr>
                {['Piece', 'Family', 'Shade', 'Price', 'Stock'].map((h) => (
                  <th
                    key={h}
                    className="border-b border-line px-[0.8rem] py-[0.7rem] text-left text-[0.62rem] font-extrabold uppercase tracking-[0.26em] text-muted"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map((p) => (
                <tr key={p.id} className="[&:last-child_td]:border-b-0">
                  <td className="border-b border-line px-[0.8rem] py-[0.85rem] align-middle">
                    <Thumb
                      product={p}
                      className="mr-[0.8rem] inline-grid h-[44px] w-[38px] place-items-center overflow-hidden rounded-[9px] bg-card align-middle [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:grayscale"
                    />
                    <strong>{p.name}</strong>
                  </td>
                  <td className="border-b border-line px-[0.8rem] py-[0.85rem] align-middle">{p.cat}</td>
                  <td className="border-b border-line px-[0.8rem] py-[0.85rem] align-middle">{p.shade}</td>
                  <td className="border-b border-line px-[0.8rem] py-[0.85rem] align-middle">{EGP(p.price)}</td>
                  <td
                    className={`border-b border-line px-[0.8rem] py-[0.85rem] align-middle ${
                      p.stock <= 10 ? 'font-extrabold text-err' : ''
                    }`}
                  >
                    {p.stock}
                    {p.stock <= 10 ? ' — low' : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
