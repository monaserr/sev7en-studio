# SEV7EN STUDIO

A complete front-end e-commerce website for **SEV7EN STUDIO** — tonal black
clothing from Cairo. Built from Mohamed Nasser's SEV7EN STUDIO Figma design.

> No logo across the chest. No colour shouting. One winged 7 stitched in the
> back, black as the cloth.

## What it is

A store in monochrome: black background, white text, elegant serif display
headlines, letterspaced uppercase labels, and an original winged-7 motif
drawn as inline SVG. Product photography is real black-clothing stock
photography (see Photo credits), converted to tonal grayscale to match the
monochrome design, with an original SVG garment illustration as a fallback
behind every photo. A light "bone white" theme is one tap away in the header.

## Tech stack

- **React 19** + **Vite 7** (`@vitejs/plugin-react`)
- **React Router 7** — `HashRouter`, so the built `dist/` works from any
  static host, sub-path or plain file preview with no server rewrites
  (routes live after the `#`, e.g. `#/shop`, `#/product/onyx-crew`)
- **Tailwind CSS 3** (+ PostCSS / Autoprefixer) — utility classes throughout,
  with theme colours mapped to CSS variables in `tailwind.config.js` so the
  dark/light toggle re-skins the whole app at once
- **Framer Motion 12** — hero line-mask reveal, route transitions, cart
  drawer slide-in, search overlay, scroll-triggered fades, footer logotype
  rise; `MotionConfig reducedMotion="user"` plus a CSS
  `prefers-reduced-motion` block keep motion calm when requested
- Cart, orders and theme state via React context (`src/context/StoreContext.jsx`),
  persisted in `localStorage`
- Google Fonts (Playfair Display, Manrope, Pinyon Script) with serif/sans
  fallbacks

## Features

- **Home** — split hero ("BLACK ON BLACK." + ALL PIECES card), marquee strip,
  New Arrivals row with quick-add, brand statement with winged-7 logo and
  script signature, "TONAL, NOT LOUD" story with shade swatches, collection
  tiles, and a validated newsletter signup.
- **Shop** — 12 tonal products in EGP, category filter chips
  (All / Sweatshirts / Tees / Hoodies / Caps) and sorting by price or name.
- **Product detail** — large garment photo, required size selection
  (S/M/L/XL, caps are one size) with validation, quantity stepper, details
  accordion, related pieces.
- **Cart** — slide-in drawer plus a full cart page, quantity steppers,
  remove, subtotal, flat EGP 80 shipping (free at EGP 3,000 and over).
  Cart and theme persist in `localStorage`.
- **Checkout** — contact / shipping / payment-method form (Cash on delivery,
  Vodafone Cash, Card on delivery) with inline validation, including
  Egyptian mobile numbers, and an order summary.
- **Order success** — generated order number, itemised summary, cart cleared.
- **Search** — overlay with live results across names, families and shades.
- **Admin** — revenue / orders / pieces / catalogue stat cards, orders list,
  click an order for its detail panel and change its status
  (Pending / Shipped / Delivered / Cancelled), plus a products table with
  stock levels. Orders placed in the store appear here.
- **Motion** — slow hero line-mask reveal, card hover zoom with quick-add
  slide-up, drawer slide-in, view transitions, marquee, oversized SEV7EN
  footer logotype rising on scroll, scroll-triggered fades. All of it
  respects `prefers-reduced-motion`.
- **Responsive** — desktop, tablet and mobile layouts with a mobile menu.

## Project structure

```
index.html                  Vite entry page
src/
  main.jsx                  HashRouter + StoreProvider
  App.jsx                   routes + page transitions
  index.css                 Tailwind layers, theme tokens, marquee/photo CSS
  data/products.js          catalogue, seed orders, pricing helpers
  context/StoreContext.jsx  cart / orders / theme / toast state
  components/               Header, Footer, ProductCard, drawer/search/toast,
                            winged-7 + garment SVG marks
  pages/                    Home, Shop, Product, Cart, Checkout, Success, Admin
public/images/              14 tonal garment photos
```

## How to run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Photo credits

Product photos are properly licensed stock photography from
[Unsplash](https://unsplash.com) and [Pexels](https://www.pexels.com)
(both licences allow free commercial use without attribution; credited
here anyway), downloaded, converted to tonal grayscale and stored locally
in `public/images/` so the store never depends on a CDN:

- Unsplash: Onyx Crew `photo-1578587018452`, Charcoal Crew
  `photo-1578681994506`, Ribbed Mono Crew `photo-1591047139829`,
  Midnight Pocket Tee `photo-1583743814966`, Graphite Tee
  `photo-1583744946564`, Washed Ink Hoodie `photo-1556821840`,
  Winged Seven Cap `photo-1521369909029`, Flat Brim Seven
  `photo-1534215754734`, Tees collection tile `photo-1618354691373`.
- Pexels: Jet Heavy Tee `8532616`, Core Black Tee `4066293`,
  Void Hoodie `1183266`, Ash Zip Hoodie `6311392`,
  Sweatshirts collection tile `1884584`.

## Note

Built from Mohamed Nasser's SEV7EN STUDIO Figma design. This is a
front-end only build: no real payments are processed and no real orders
are placed — checkout, orders and admin data live entirely in the browser.

Powered by [MNX](https://www.linkedin.com/in/mohamed-nasser-9588a533b).
