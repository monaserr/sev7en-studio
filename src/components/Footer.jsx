import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const colTitle =
  'mb-4 text-[0.66rem] font-extrabold uppercase tracking-[0.3em] text-muted';
const colLink = 'text-[0.92rem] text-ink transition-opacity duration-300 hover:opacity-60';

export default function Footer() {
  return (
    <footer className="mt-8 overflow-hidden border-t border-line px-[clamp(1.2rem,4vw,3.5rem)] pb-[1.6rem] pt-14">
      <div className="mx-auto grid max-w-site grid-cols-[1.6fr_1fr_1fr_1.2fr] gap-10 max-[1024px]:grid-cols-2 max-[480px]:grid-cols-1">
        <div className="flex flex-col items-start gap-[0.55rem]">
          <p className="mb-[0.8rem] font-serif text-[1.3rem] font-semibold tracking-[0.3em]">
            SEV<span className="seven">7</span>EN STUDIO
          </p>
          <p className="muted">
            Tonal black clothing from Cairo.
            <br />
            One winged seven, stitched in the back.
          </p>
        </div>
        <div className="flex flex-col items-start gap-[0.55rem]">
          <h4 className={colTitle}>Shop</h4>
          <Link className={colLink} to="/shop">All pieces</Link>
          <Link className={colLink} to="/shop?cat=Sweatshirts">Sweatshirts</Link>
          <Link className={colLink} to="/shop?cat=Tees">Tees</Link>
          <Link className={colLink} to="/shop?cat=Hoodies">Hoodies</Link>
          <Link className={colLink} to="/shop?cat=Caps">Caps</Link>
        </div>
        <div className="flex flex-col items-start gap-[0.55rem]">
          <h4 className={colTitle}>Studio</h4>
          <Link className={colLink} to="/?section=about">About</Link>
          <Link className={colLink} to="/?section=collections">Collections</Link>
          <Link className={colLink} to="/admin">Admin</Link>
          <Link className={colLink} to="/cart">Cart</Link>
        </div>
        <div className="flex flex-col items-start gap-[0.55rem]">
          <h4 className={colTitle}>Care</h4>
          <p className="muted">
            Wash cold, inside out.
            <br />
            Dry in shade. Black stays black.
          </p>
          <p className="muted">
            Exchanges within 14 days,
            <br />
            tags on, unworn.
          </p>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        initial={{ y: 38, opacity: 0.4 }}
        whileInView={{ y: 0, opacity: 0.92 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.2, ease: [0.22, 0.8, 0.24, 1] }}
        className="my-4 mt-12 text-center font-serif text-[clamp(4.5rem,17.5vw,16.5rem)] font-semibold leading-[0.95] tracking-[0.06em]"
      >
        SEV7EN
      </motion.div>

      <div className="mx-auto flex max-w-site flex-wrap justify-between gap-4 border-t border-line pt-[1.2rem] text-[0.62rem] font-extrabold uppercase tracking-[0.28em] text-muted max-[480px]:justify-center max-[480px]:text-center">
        <span>© 2026 SEV7EN STUDIO</span>
        <span>BLACK ON BLACK — DROP 07</span>
        <span>CAIRO, EGYPT</span>
        <span className="powered">
          Powered by{' '}
          <a
            href="https://www.linkedin.com/in/mohamed-nasser-9588a533b"
            target="_blank"
            rel="noopener noreferrer"
          >
            MNX
          </a>
        </span>
      </div>
    </footer>
  );
}
