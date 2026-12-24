// SEV7EN STUDIO catalogue — Drop 07, the Tonal Series.
// Photos live in public/images/ (see README for credits); each product also
// carries tonal fill/line colours for the garment illustration fallback.

export const SHIPPING = 80;
export const FREE_OVER = 3000;

export const EGP = (n) => 'EGP ' + n.toLocaleString('en-EG');

const img = (id) => `${import.meta.env.BASE_URL}images/${id}.jpg`;

export const PRODUCTS = [
  { id: 'onyx-crew', name: 'Onyx Crew', cat: 'Sweatshirts', price: 1450, shade: 'Onyx black', fill: '#171717', line: '#4a4a4a', tag: 'New', stock: 24, desc: 'Heavyweight 420gsm loopback fleece with ribbed side gussets. The winged seven sits between the shoulder blades, stitched in thread the same black as the cloth.' },
  { id: 'jet-tee', name: 'Jet Heavy Tee', cat: 'Tees', price: 850, shade: 'Jet black', fill: '#0a0a0a', line: '#3d3d3d', tag: 'New', stock: 40, desc: 'A boxy 240gsm jersey tee that holds its shape wash after wash. Dropped shoulder, tight collar, nothing on the chest.' },
  { id: 'ink-hoodie', name: 'Washed Ink Hoodie', cat: 'Hoodies', price: 1850, shade: 'Washed ink', fill: '#232323', line: '#565656', tag: 'New', stock: 18, desc: 'Garment-washed until the black softens half a shade. Double-lined hood, hidden phone pocket inside the kangaroo, tonal drawcord tips.' },
  { id: 'seven-cap', name: 'Winged Seven Cap', cat: 'Caps', price: 650, shade: 'Matte black', fill: '#131313', line: '#484848', tag: 'Signature', stock: 32, desc: 'Six-panel unstructured cap in matte twill. The winged seven is embroidered tone-on-tone — visible only when the light catches it.' },
  { id: 'charcoal-crew', name: 'Charcoal Crew', cat: 'Sweatshirts', price: 1390, shade: 'Charcoal', fill: '#2b2b2b', line: '#5e5e5e', tag: '', stock: 21, desc: 'The lightest black we make — charcoal that reads black indoors and graphite in the sun. Brushed interior, ribbed cuffs that stay put.' },
  { id: 'midnight-tee', name: 'Midnight Pocket Tee', cat: 'Tees', price: 920, shade: 'Midnight', fill: '#101216', line: '#434a55', tag: '', stock: 27, desc: 'A chest pocket cut from the same cloth, stitched flat so it disappears. Slightly longer body, side-seamed, pre-shrunk.' },
  { id: 'void-hoodie', name: 'Void Hoodie', cat: 'Hoodies', price: 1950, shade: 'Void black', fill: '#080808', line: '#383838', tag: 'Limited', stock: 9, desc: 'Our darkest dye, triple-dipped. Oversized through the body with a sculpted hood that stands on its own. Numbered inside the hem.' },
  { id: 'rib-crew', name: 'Ribbed Mono Crew', cat: 'Sweatshirts', price: 1520, shade: 'Mono black', fill: '#1c1c1c', line: '#505050', tag: '', stock: 16, desc: 'All-over fine rib that catches light in lines. Raglan sleeve, cropped a touch, made to layer under the Void Hoodie.' },
  { id: 'graphite-tee', name: 'Graphite Tee', cat: 'Tees', price: 790, shade: 'Graphite', fill: '#333333', line: '#666666', tag: '', stock: 35, desc: 'Sun-faded graphite, like a favourite tee five years in — without the wait. Soft hand, reinforced collar.' },
  { id: 'ash-hoodie', name: 'Ash Zip Hoodie', cat: 'Hoodies', price: 1750, shade: 'Ash black', fill: '#282828', line: '#5a5a5a', tag: '', stock: 14, desc: 'A two-way matte zip, split kangaroo pockets and an ash-black wash. The layer you reach for from October to April.' },
  { id: 'flat-cap', name: 'Flat Brim Seven', cat: 'Caps', price: 720, shade: 'Carbon', fill: '#191919', line: '#4e4e4e', tag: '', stock: 20, desc: 'Structured crown, flat brim, carbon-black wool blend. Tonal embroidery front and back — the back one is the winged seven.' },
  { id: 'core-tee', name: 'Core Black Tee', cat: 'Tees', price: 690, shade: 'Core black', fill: '#111111', line: '#454545', tag: 'Essential', stock: 48, desc: 'The first piece we ever made, unchanged. Midweight jersey, true to size, the black every other black is measured against.' },
].map((p) => ({ ...p, img: img(p.id) }));

export const byId = (id) => PRODUCTS.find((p) => p.id === id);

export const CATS = ['All', 'Sweatshirts', 'Tees', 'Hoodies', 'Caps'];

export const TILE_IMAGES = {
  Sweatshirts: img('tile-sweatshirts'),
  Tees: img('tile-tees'),
  Hoodies: img('ink-hoodie'),
  Caps: img('seven-cap'),
};

export const SEED_ORDERS = [
  { id: 'SV7-1042', date: '2026-12-22', customer: 'Omar Adel', city: 'Cairo', phone: '01001234567', email: 'omar@example.com', pay: 'Cash on delivery', status: 'Shipped', items: [{ id: 'onyx-crew', size: 'L', qty: 1 }, { id: 'seven-cap', size: 'One size', qty: 1 }] },
  { id: 'SV7-1041', date: '2026-12-21', customer: 'Salma Reda', city: 'Alexandria', phone: '01112345678', email: 'salma@example.com', pay: 'Vodafone Cash', status: 'Pending', items: [{ id: 'ink-hoodie', size: 'M', qty: 1 }] },
  { id: 'SV7-1040', date: '2026-12-20', customer: 'Karim Fathy', city: 'Giza', phone: '01223456789', email: 'karim@example.com', pay: 'Card on delivery', status: 'Delivered', items: [{ id: 'jet-tee', size: 'M', qty: 2 }, { id: 'core-tee', size: 'M', qty: 1 }] },
  { id: 'SV7-1039', date: '2026-12-19', customer: 'Nour El Din', city: 'Mansoura', phone: '01534567890', email: 'nour@example.com', pay: 'Cash on delivery', status: 'Delivered', items: [{ id: 'void-hoodie', size: 'XL', qty: 1 }] },
  { id: 'SV7-1038', date: '2026-12-18', customer: 'Hana Samy', city: 'Benha', phone: '01098765432', email: 'hana@example.com', pay: 'Vodafone Cash', status: 'Cancelled', items: [{ id: 'graphite-tee', size: 'S', qty: 1 }] },
];

export const orderSubtotal = (o) =>
  o.items.reduce((s, i) => s + (byId(i.id)?.price ?? 0) * i.qty, 0);

export const shippingFor = (sub) => (sub === 0 || sub >= FREE_OVER ? 0 : SHIPPING);

export const orderTotal = (o) =>
  o.total ?? orderSubtotal(o) + shippingFor(orderSubtotal(o));
