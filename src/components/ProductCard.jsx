import { useNavigate } from 'react-router-dom';
import { EGP } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';
import { Photo } from './Marks.jsx';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useStore();
  const open = () => navigate(`/product/${product.id}`);

  return (
    <article
      className="group relative w-full cursor-pointer overflow-hidden rounded-[18px] bg-card text-left text-cardink transition-transform duration-500 ease-sev hover:-translate-y-[5px]"
      tabIndex={0}
      role="button"
      aria-label={`${product.name}, ${EGP(product.price)}`}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter') open();
      }}
    >
      {product.tag && <span className="p-tag">{product.tag}</span>}
      <div className="aspect-[4/4.55] overflow-hidden">
        <Photo product={product} imgClassName="group-hover:scale-[1.07]" />
      </div>
      <button
        type="button"
        aria-label={`Quick add ${product.name}`}
        className="absolute inset-x-4 bottom-[8.9rem] z-[2] translate-y-[14px] rounded-full bg-cardink p-[0.8rem] text-[0.66rem] font-extrabold uppercase tracking-[0.26em] text-card opacity-0 transition duration-300 ease-sev hover:opacity-90 focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 max-[480px]:inset-x-[0.7rem] max-[480px]:bottom-[8.4rem]"
        onClick={(e) => {
          e.stopPropagation();
          addToCart(product.id, product.cat === 'Caps' ? 'One size' : 'M', 1);
        }}
      >
        Quick add +
      </button>
      <div className="px-[1.2rem] pb-[1.15rem] pt-[0.4rem] max-[480px]:px-[0.9rem] max-[480px]:pb-4">
        <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.3em] opacity-50">
          {product.cat.slice(0, -1)}
        </p>
        <h3 className="my-[0.15rem] font-serif text-[1.22rem] font-semibold leading-[1.2] max-[480px]:text-[1.02rem]">
          {product.name}
        </h3>
        <p className="text-[0.78rem] opacity-60">{product.shade}</p>
        <div className="mt-[0.55rem] flex items-center justify-between">
          <span className="font-extrabold tracking-[0.04em]">{EGP(product.price)}</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
    </article>
  );
}
