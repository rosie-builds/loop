export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const asset = (p) => `${BASE}${p}`;

export const categories = [
  { key: 'all', label: 'All' },
  { key: 'bags', label: 'Bags' },
  { key: 'caps', label: 'Caps' },
  { key: 'jewelry', label: 'Jewelry' },
  { key: 'shades', label: 'Shades' },
  { key: 'belts', label: 'Belts' },
];

export const products = [
  {
    slug: 'coach-shoulder-bag',
    name: 'Coach Shoulder Bag',
    price: 2800,
    category: 'bags',
    condition: 'Vintage',
    badge: 'One of a kind',
    image: '/assets/bag-coach.jpg',
    size: 'One size',
    era: 'Y2K',
    seller: 'Nour H.',
    location: 'Zamalek, Cairo',
    desc: 'Signature monogram shoulder bag with a soft, broken-in shape. Strap sits comfortably on the shoulder, hardware still bright. One small scuff on the base, priced for it.',
    details: ['Genuine coated canvas', 'Strap drop 24 cm', 'Interior zip pocket', 'Sourced in Cairo'],
  },
  {
    slug: 'y2k-baguette-bag',
    name: 'Y2K Baguette Bag',
    price: 2450,
    category: 'bags',
    condition: 'Y2K',
    badge: 'Pre-loved',
    image: '/assets/bag-y2k.jpg',
    size: 'One size',
    era: 'Early 2000s',
    seller: 'Dina S.',
    location: 'Heliopolis, Cairo',
    desc: 'Glossy cherry-red patent baguette with a chunky buckle. Fits a phone, keys and a small wallet. Patent has light creasing at the fold, nothing that shows when worn.',
    details: ['Patent faux leather', 'Top zip closure', 'Short shoulder strap', 'Freshly cleaned'],
  },
  {
    slug: 'guess-shoulder-bag',
    name: 'Guess Shoulder Bag',
    price: 2600,
    category: 'bags',
    condition: 'Classic',
    badge: 'Pre-loved',
    image: '/assets/bag-guess.jpg',
    size: 'One size',
    era: '2000s',
    seller: 'Mariam K.',
    location: 'Maadi, Cairo',
    desc: 'Black slouchy shoulder bag with a silver ring detail and studded gussets. Roomy enough for a 13" tablet. Lining is intact, zip runs smooth.',
    details: ['Soft leather-look finish', 'Silver hardware', 'Two interior slip pockets', 'Comes with dust bag'],
  },
  {
    slug: 'nylon-crossbody-bag',
    name: 'Nylon Crossbody Bag',
    price: 1850,
    category: 'bags',
    condition: 'Daily',
    badge: 'Pre-loved',
    image: '/assets/bag-crossbody.jpg',
    size: 'One size',
    era: '90s sport',
    seller: 'Youssef A.',
    location: 'Nasr City, Cairo',
    desc: 'Lightweight black nylon crossbody with an adjustable webbing strap. The everyday bag: wipe clean, folds flat, holds more than it looks.',
    details: ['Water-resistant nylon', 'Adjustable strap up to 120 cm', 'Front zip pocket', 'Machine washable on cold'],
  },
  {
    slug: 'washed-denim-cap',
    name: 'Washed Denim Cap',
    price: 450,
    category: 'caps',
    condition: 'Y2K',
    badge: 'Daily',
    image: '/assets/cap-denim.jpg',
    size: 'Adjustable',
    era: '90s',
    seller: 'Omar F.',
    location: 'Dokki, Cairo',
    desc: 'Faded black denim cap with a stitched mountain patch. Soft brim, broken in exactly where you want it. Adjustable strap at the back.',
    details: ['100% cotton denim', 'One size, adjustable', 'Embroidered patch', 'Gently worn'],
  },
  {
    slug: 'chunky-silver-ring',
    name: 'Chunky Silver Ring',
    price: 380,
    category: 'jewelry',
    condition: 'Vintage',
    badge: 'One of a kind',
    image: '/assets/ring-silver.jpg',
    size: 'Size 54 (US 7)',
    era: '80s',
    seller: 'Salma R.',
    location: 'Downtown, Cairo',
    desc: 'Heavy, hand-worked silver-tone ring with an irregular band. Real weight to it, natural patina left as found.',
    details: ['Silver-tone metal', 'Size 54 / US 7', '9 g', 'Polished, patina kept'],
  },
  {
    slug: 'oval-retro-shades',
    name: 'Oval Retro Shades',
    price: 650,
    category: 'shades',
    condition: 'Y2K',
    badge: 'Pre-loved',
    image: '/assets/shades-oval.jpg',
    size: 'One size',
    era: 'Early 2000s',
    seller: 'Hana M.',
    location: 'Sheikh Zayed, Giza',
    desc: 'Slim oval frames with a dark tint. Lenses are clean with no scratches, arms sit tight. Comes with a soft pouch.',
    details: ['Metal frame', 'UV400 lenses', 'Includes pouch', 'No scratches'],
  },
  {
    slug: 'western-leather-belt',
    name: 'Western Leather Belt',
    price: 520,
    category: 'belts',
    condition: 'Classic',
    badge: 'Daily',
    image: '/assets/belt-leather.jpg',
    size: 'Fits 70-90 cm',
    era: '90s',
    seller: 'Kareem T.',
    location: 'Mohandessin, Giza',
    desc: 'Proper full-grain leather belt with a tarnished brass buckle. Softened with wear in the best way, will outlast most things in your wardrobe.',
    details: ['Full-grain leather', 'Brass buckle', 'Width 3.5 cm', 'Five holes, 70-90 cm'],
  },
];

export const findProduct = (slug) => products.find((p) => p.slug === slug);

export const filterByCategory = (key) =>
  !key || key === 'all' ? products : products.filter((p) => p.category === key);

export const egp = (n) => `EGP ${Number(n).toLocaleString('en-US')}`;

export const searchProducts = (q) => {
  const t = (q || '').trim().toLowerCase();
  if (!t) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(t) ||
      p.category.includes(t) ||
      p.condition.toLowerCase().includes(t) ||
      p.badge.toLowerCase().includes(t)
  );
};
