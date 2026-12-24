import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { byId, PRODUCTS, TILE_IMAGES } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Reveal from '../components/Reveal.jsx';
import { Photo, Winged7 } from '../components/Marks.jsx';

const EASE = [0.22, 0.8, 0.24, 1];
const sectionHead = 'mb-[1.6rem] mt-[clamp(3rem,7vh,5rem)] flex items-end justify-between gap-4';
const sectionTitle =
  'mt-2 font-serif text-[clamp(2rem,4.6vw,3.4rem)] font-medium leading-[1.05] tracking-[0.02em]';
const productRow =
  'grid grid-cols-4 gap-[1.1rem] max-[1024px]:grid-cols-3 max-[820px]:grid-cols-2 max-[480px]:gap-[0.7rem]';

function MaskLine({ children, delay = 0 }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: '112%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.15, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { toast } = useStore();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState({ text: '', kind: '' });

  // /?section=collections | about — scroll to that part of the home page
  useEffect(() => {
    const section = searchParams.get('section');
    if (section) {
      const t = setTimeout(() => {
        document
          .getElementById(section)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return () => clearTimeout(t);
    }
  }, [searchParams]);

  const hero = byId('onyx-crew');
  const shades = [
    ['Jet', '#0a0a0a', '#f4f1ec'],
    ['Onyx', '#171717', '#f4f1ec'],
    ['Washed ink', '#232323', '#f4f1ec'],
    ['Charcoal', '#2b2b2b', '#f4f1ec'],
    ['Graphite', '#3a3a3a', '#f4f1ec'],
    ['Ash', '#55524d', '#f4f1ec'],
    ['Stone', '#8a857c', '#111111'],
    ['Bone', '#e8e2d6', '#111111'],
  ];
  const tiles = [
    ['Sweatshirts', 'Heavy fleece, quiet collars.'],
    ['Tees', 'Boxy jersey in five blacks.'],
    ['Hoodies', 'Sculpted hoods, tonal cords.'],
    ['Caps', 'The winged seven, tone on tone.'],
  ];

  const subscribe = (e) => {
    e.preventDefault();
    const v = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      setMsg({
        text: 'That email does not look complete — check it and try again.',
        kind: 'err',
      });
      return;
    }
    setMsg({
      text: 'You are on the black list. One letter per drop, nothing else.',
      kind: 'ok',
    });
    setEmail('');
    toast('Subscribed — welcome to the black list');
  };

  return (
    <>
      {/* ---------- hero ---------- */}
      <div className="grid grid-cols-[1.15fr_0.85fr] items-center gap-[clamp(2rem,5vw,5rem)] pb-[clamp(3rem,6vh,4.5rem)] pt-[clamp(3rem,7vh,5.5rem)] max-[820px]:grid-cols-1 max-[820px]:pt-[2.4rem]">
        <div>
          <p className="eyebrow overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: '112%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: EASE }}
            >
              SEV7EN STUDIO — EST. CAIRO
            </motion.span>
          </p>
          <h1 className="mb-[1.6rem] mt-[1.2rem] font-serif text-[clamp(3.4rem,9.5vw,8.2rem)] font-medium leading-[0.98] tracking-[0.01em]">
            <MaskLine>BLACK</MaskLine>
            <MaskLine delay={0.16}>
              ON <em className="font-normal italic">BLACK.</em>
            </MaskLine>
          </h1>
          <p className="max-w-[30rem] text-[1.02rem] text-muted">
            Twelve pieces. One colour, worn twelve ways. Heavy cotton, cut quiet,
            finished with a single winged seven stitched where only you know it is.
          </p>
          <div className="mb-[2.4rem] mt-[2.2rem] flex flex-wrap gap-[0.9rem]">
            <Link className="btn btn-solid" to="/shop">
              Shop the drop
            </Link>
            <Link className="btn btn-ghost" to="/?section=collections">
              Collections
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-[0.9rem] text-[0.66rem] font-bold uppercase tracking-[0.24em] text-muted max-[480px]:gap-[0.6rem]">
            <span>Drop 07 — Tonal Series</span>
            <span className="h-1 w-1 rounded-full bg-muted" />
            <span>Ships across Egypt</span>
            <span className="h-1 w-1 rounded-full bg-muted" />
            <span>Cash on delivery</span>
          </div>
        </div>

        <motion.button
          type="button"
          aria-label="Shop all pieces"
          onClick={() => navigate('/shop')}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          whileHover={{ y: -6, rotate: -0.4 }}
          className="group w-full overflow-hidden rounded-[22px] bg-card px-[1.6rem] pb-[1.2rem] pt-[1.4rem] text-left text-cardink max-[820px]:max-w-[520px]"
        >
          <span className="text-[0.64rem] font-extrabold tracking-[0.34em]">ALL PIECES</span>
          <span className="block py-4">
            <span className="block aspect-[4/3.7] overflow-hidden rounded-[14px]">
              <Photo product={hero} eager imgClassName="group-hover:scale-[1.045]" />
            </span>
          </span>
          <span className="flex justify-between border-t border-[color-mix(in_srgb,var(--card-ink)_18%,transparent)] pt-[0.9rem] text-[0.66rem] font-extrabold tracking-[0.28em]">
            <span>THE TONAL SERIES</span>
            <span>12 PIECES →</span>
          </span>
        </motion.button>
      </div>

      {/* ---------- new arrivals ---------- */}
      <Reveal className={sectionHead}>
        <div>
          <p className="eyebrow">Drop 07</p>
          <h2 className={sectionTitle}>NEW ARRIVALS</h2>
        </div>
        <Link className="text-link" to="/shop">
          View all twelve →
        </Link>
      </Reveal>
      <div className={productRow}>
        {PRODUCTS.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {/* ---------- statement ---------- */}
      <Reveal
        id="about"
        className="mt-[clamp(3.5rem,8vh,5.5rem)] scroll-mt-28 border-y border-line px-4 py-[clamp(4.5rem,11vh,7.5rem)] text-center"
      >
        <div className="mb-8 grid place-items-center">
          <Winged7 width={170} />
        </div>
        <p className="mx-auto max-w-[52rem] font-serif text-[clamp(1.5rem,3.6vw,2.6rem)] font-medium leading-[1.35]">
          “No logo across the chest. No colour shouting.
          <br />
          One winged 7 stitched in the back, <em className="italic">black as the cloth.</em>”
        </p>
        <p className="mt-[2.2rem] -rotate-3 font-script text-[clamp(2.2rem,5vw,3.4rem)] text-muted">
          Sev7en Studio
        </p>
      </Reveal>

      {/* ---------- tonal story ---------- */}
      <Reveal className="grid grid-cols-2 items-center gap-[clamp(2rem,6vw,6rem)] py-[clamp(3.5rem,8vh,5.5rem)] max-[820px]:grid-cols-1">
        <div>
          <p className="eyebrow">The idea</p>
          <h2 className={sectionTitle}>
            TONAL,
            <br />
            NOT LOUD.
          </h2>
          <p className="mb-8 mt-[1.4rem] max-w-[32rem] text-muted">
            Every piece starts from the same black and moves half a shade at a time —
            jet, onyx, charcoal, washed ink. The difference is in the hand of the
            fabric: loopback fleece against ribbed cuff, matte print against raised
            stitch. You do not announce yourself. The cut does it, quietly, at close
            range.
          </p>
          <Link className="btn btn-ghost" to="/shop">
            Explore the series
          </Link>
        </div>
        <div className="grid grid-cols-4 gap-[0.7rem] max-[480px]:grid-cols-2">
          {shades.map(([name, bg, fg]) => (
            <div
              key={name}
              style={{ background: bg, color: fg }}
              className="flex aspect-[3/4.4] items-end rounded-[14px] p-[0.8rem] text-[0.58rem] font-extrabold uppercase tracking-[0.24em] transition-transform duration-500 ease-sev hover:-translate-y-2"
            >
              {name}
            </div>
          ))}
        </div>
      </Reveal>

      {/* ---------- collections ---------- */}
      <Reveal id="collections" className={`${sectionHead} scroll-mt-28`}>
        <div>
          <p className="eyebrow">Four families</p>
          <h2 className={sectionTitle}>COLLECTIONS</h2>
        </div>
      </Reveal>
      <div className="grid grid-cols-4 gap-[1.1rem] max-[1024px]:grid-cols-3 max-[820px]:grid-cols-2 max-[480px]:gap-[0.7rem]">
        {tiles.map(([cat, line]) => {
          const p = PRODUCTS.find((x) => x.cat === cat);
          const n = PRODUCTS.filter((x) => x.cat === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => navigate(`/shop?cat=${cat}`)}
              className="group w-full rounded-[18px] border border-line bg-panel px-[1.3rem] pb-[1.3rem] pt-[1.6rem] text-left transition duration-500 ease-sev hover:-translate-y-[5px] hover:border-muted"
            >
              <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.28em] text-muted">
                {n} pieces
              </span>
              <span className="my-4 mb-4 mt-[0.7rem] block aspect-[4/3.1] overflow-hidden rounded-xl">
                <Photo
                  product={p}
                  src={TILE_IMAGES[cat]}
                  alt={`${cat} collection`}
                  imgClassName="group-hover:scale-[1.06]"
                />
              </span>
              <h3 className="font-serif text-[1.35rem] font-semibold">{cat}</h3>
              <p className="text-[0.85rem] text-muted">{line}</p>
            </button>
          );
        })}
      </div>

      {/* ---------- newsletter ---------- */}
      <Reveal className="mt-[clamp(3.5rem,8vh,5.5rem)] border-t border-line px-4 py-[clamp(4rem,10vh,6.5rem)] text-center">
        <p className="eyebrow">The black list</p>
        <h2 className={sectionTitle}>
          First to know.
          <br />
          <em className="font-normal italic">Never shouted at.</em>
        </h2>
        <p className="mx-auto mb-8 mt-[1.1rem] max-w-[26rem] text-muted">
          One letter per drop. Early access to the next tonal series, nothing else.
        </p>
        <form
          onSubmit={subscribe}
          noValidate
          className="mx-auto flex max-w-[30rem] justify-center gap-[0.7rem] max-[480px]:flex-col"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            aria-label="Email address"
            autoComplete="email"
            className="min-w-0 flex-1 rounded-full border border-line bg-panel px-[1.4rem] py-[0.95rem] text-[0.95rem] text-ink outline-none transition-colors duration-300 focus:border-ink"
          />
          <button type="submit" className="btn btn-solid">
            Join
          </button>
        </form>
        <p
          role="status"
          className={`mt-4 min-h-[1.5rem] text-[0.88rem] ${
            msg.kind === 'err' ? 'text-err' : 'text-ink'
          }`}
        >
          {msg.text}
        </p>
      </Reveal>
    </>
  );
}
