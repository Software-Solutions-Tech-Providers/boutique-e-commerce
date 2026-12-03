import type { ColorSwatch, Product } from '../types/storefront';
import {
  EMPTY_PRODUCTS,
  ONE_PRODUCT,
  THOUSAND_PRODUCTS,
  WORST_CASE_PRODUCTS,
} from './worstCaseFixtures';

export type DataFixtureMode = 'demo' | 'worst' | 'empty' | 'one' | '1000';

export const DATA_FIXTURE_MODES: { id: DataFixtureMode; label: string }[] = [
  { id: 'demo', label: 'Demo' },
  { id: 'worst', label: 'Worst case' },
  { id: 'empty', label: 'Empty' },
  { id: 'one', label: 'One' },
  { id: '1000', label: '1,000 rows' },
];

export function getActiveDataMode(): DataFixtureMode {
  if (!import.meta.env.DEV || typeof window === 'undefined') {
    return 'demo';
  }
  const raw = new URLSearchParams(window.location.search).get('data');
  if (raw === 'worst' || raw === 'empty' || raw === 'one' || raw === '1000' || raw === 'demo') {
    return raw;
  }
  return 'demo';
}

export const COLOR_SWATCHES: ColorSwatch[] = [
  { name: 'Kumkum', hex: '#7C1D2E' },
  { name: 'Plum', hex: '#4B1D3F' },
  { name: 'Emerald', hex: '#235943' },
  { name: 'Royal Blue', hex: '#1E4A7A' },
  { name: 'Ivory', hex: '#E8DEC8' },
  { name: 'Rose', hex: '#DDA4B4' },
  { name: 'Mustard', hex: '#D1A032' },
  { name: 'Black', hex: '#1D1B1C' },
];

export const DEMO_PRODUCTS: Product[] = [
  {
    id: 'vb-01',
    slug: 'madurai-kumkum-tissue-silk-saree',
    sku: 'VGB-S-001',
    name: 'Madurai Kumkum — Zari Tissue Silk Saree',
    category: 'sarees',
    fabric: 'Tissue silk',
    weaveFamily: 'Tissue & Organza',
    price: 1290,
    mrp: 1690,
    isNew: true,
    isBestseller: true,
    rating: 4.9,
    reviewCount: 42,
    color: 'Kumkum',
    colorHex: '#7C1D2E',
    occasions: ['Wedding', 'Festive', 'Party'],
    images: [
      '/images/saree-kumkum.jpg',
      '/images/bridal-hero.jpg',
      '/images/saree-rose.jpg',
    ],
    shortDescription:
      'Lustrous Madurai kumkum-crimson tissue silk woven with antique gold temple motifs and hand-knotted tassels.',
    details: [
      'Fabric: Pure-finish tissue silk with subtle metallic sheen',
      'Weave: Hand-guided temple zari border inspired by Madurai Meenakshi motifs',
      'Drape: Featherlight 5.5m body with effortless pleat hold',
      'Blouse: 0.85m matching unstitched kumkum silk blouse included',
    ],
    careInstructions: [
      'Dry clean only for first three washes to preserve antique zari luster.',
      'Steam press on low heat from the reverse side.',
      'Store wrapped in unbleached muslin cloth away from direct sunlight.',
    ],
    blouseIncluded: '0.85m matching unstitched silk blouse',
    lengthMeters: '5.5m saree + 0.85m blouse (6.35m total)',
  },
  {
    id: 'vb-02',
    slug: 'vaigai-sungudi-indigo-cotton-saree',
    sku: 'VGB-S-002',
    name: 'Vaigai Sungudi — Indigo Temple Cotton Saree',
    category: 'sarees',
    fabric: 'Narayanpet cotton',
    weaveFamily: 'Sungudi & Cotton',
    price: 1099,
    mrp: 1465,
    isNew: true,
    isBestseller: true,
    rating: 4.8,
    reviewCount: 38,
    color: 'Royal Blue',
    colorHex: '#1E4A7A',
    occasions: ['Festive', 'Everyday'],
    images: [
      '/images/saree-sungudi.jpg',
      '/images/saree-royal-blue.jpg',
      '/images/saree-kumkum.jpg',
    ],
    shortDescription:
      'Breathable Madurai Sungudi & Narayanpet cotton in deep indigo with heritage temple-red zari borders.',
    details: [
      'Fabric: 100% combed handloom cotton with crisp natural starch',
      'Border: Classic rudraksha & temple-spire zari border in contrasting crimson',
      'Comfort: All-day breathable drape tailored for humid Indian summers',
      'Blouse: 0.85m matching indigo cotton blouse with zari sleeve border',
    ],
    careInstructions: [
      'Gentle cold hand wash separately with mild liquid detergent.',
      'Dry in shade; starch lightly for crisp pleats.',
    ],
    blouseIncluded: '0.85m matching indigo cotton blouse',
    lengthMeters: '5.5m saree + 0.85m blouse (6.35m total)',
  },
  {
    id: 'vb-03',
    slug: 'royal-plum-katan-banarasi-silk-saree',
    sku: 'VGB-S-003',
    name: 'Royal Plum — Katan Banarasi Silk Saree',
    category: 'sarees',
    fabric: 'Katan Banarasi silk',
    weaveFamily: 'Banarasi',
    price: 1499,
    mrp: 1999,
    isNew: true,
    isBestseller: true,
    isBridal: true,
    rating: 4.9,
    reviewCount: 29,
    color: 'Plum',
    colorHex: '#4B1D3F',
    occasions: ['Wedding', 'Festive', 'Party'],
    images: [
      '/images/saree-plum.jpg',
      '/images/saree-kumkum.jpg',
      '/images/bridal-hero.jpg',
    ],
    shortDescription:
      'Deep wine-plum Katan Banarasi silk enriched with floral kadhua zari jaal and heritage grand pallu.',
    details: [
      'Fabric: Soft-lustre Katan Banarasi silk blend',
      'Motifs: Intricate antique gold floral vines across border and pallu',
      'Finish: Pre-finished edges with hand-twisted tassels',
      'Blouse: 0.90m matching plum silk brocade-border blouse',
    ],
    careInstructions: [
      'Dry clean only.',
      'Refold every 3 months along alternating creases.',
    ],
    blouseIncluded: '0.90m matching plum zari-border blouse',
    lengthMeters: '5.5m saree + 0.90m blouse (6.40m total)',
  },
  {
    id: 'vb-04',
    slug: 'temple-ivory-kasavu-tissue-saree',
    sku: 'VGB-S-004',
    name: 'Temple Ivory — Heritage Zari Organza Saree',
    category: 'sarees',
    fabric: 'Tissue silk',
    weaveFamily: 'Tissue & Organza',
    price: 1190,
    mrp: 1580,
    isNew: true,
    isBestseller: false,
    isBridal: true,
    rating: 4.7,
    reviewCount: 19,
    color: 'Ivory',
    colorHex: '#E8DEC8',
    occasions: ['Wedding', 'Festive'],
    images: [
      '/images/saree-ivory.jpg',
      '/images/saree-rose.jpg',
      '/images/saree-mustard.jpg',
    ],
    shortDescription:
      'Unbleached raw-ivory tissue organza framed by wide antique gold zari borders for daytime muhurthams and pujas.',
    details: [
      'Fabric: Translucent tissue organza silk with whisper-light structure',
      'Colorway: Warm unbleached ivory & muted temple gold',
      'Perfect for: Morning weddings, Onam/Pongal festivities, temple visits',
    ],
    careInstructions: [
      'Dry clean recommended.',
      'Iron on low silk setting with a thin cotton press cloth.',
    ],
    blouseIncluded: '0.85m matching ivory zari-trimmed blouse',
    lengthMeters: '5.5m saree + 0.85m blouse',
  },
  {
    id: 'vb-05',
    slug: 'lotus-rose-blush-tissue-silk-saree',
    sku: 'VGB-S-005',
    name: 'Lotus Rose — Shimmer Tissue Silk Saree',
    category: 'sarees',
    fabric: 'Bridal stone silk',
    weaveFamily: 'Tissue & Organza',
    price: 1499,
    mrp: 1950,
    isNew: true,
    isBestseller: true,
    isBridal: true,
    rating: 4.9,
    reviewCount: 31,
    color: 'Rose',
    colorHex: '#DDA4B4',
    occasions: ['Wedding', 'Festive', 'Party'],
    images: [
      '/images/saree-rose.jpg',
      '/images/saree-ivory.jpg',
      '/images/saree-kumkum.jpg',
    ],
    shortDescription:
      'Delicate lotus-pink tissue silk illuminated with delicate antique zari dots and sculpted bridal border.',
    details: [
      'Fabric: Dual-tone lotus rose tissue silk',
      'Detail: Fine scalloped gold zari border with soft shimmer under evening lights',
      'Blouse: 0.85m matching rose silk blouse',
    ],
    careInstructions: ['Dry clean only.', 'Store flat or rolled in acid-free tissue.'],
    blouseIncluded: '0.85m matching rose silk blouse',
    lengthMeters: '5.5m saree + 0.85m blouse',
  },
  {
    id: 'vb-06',
    slug: 'haldi-marigold-kanchipuram-silk-saree',
    sku: 'VGB-S-006',
    name: 'Haldi Marigold — Maroon Border Silk Saree',
    category: 'sarees',
    fabric: 'Bridal stone silk',
    weaveFamily: 'Kanchipuram',
    price: 1390,
    mrp: 1850,
    isNew: false,
    isBestseller: true,
    isBridal: true,
    rating: 4.8,
    reviewCount: 24,
    color: 'Mustard',
    colorHex: '#D1A032',
    occasions: ['Wedding', 'Festive'],
    images: [
      '/images/saree-mustard.jpg',
      '/images/saree-kumkum.jpg',
    ],
    shortDescription:
      'Radiant turmeric-gold Kanchipuram-style silk contrasted by a deep kumkum-maroon temple border.',
    details: [
      'Fabric: Rich matte-sheen festive silk',
      'Contrast: Traditional mustard-gold body paired with maroon temple pallu',
      'Blouse: Contrasting maroon silk blouse with gold border',
    ],
    careInstructions: ['Dry clean only.', 'Avoid direct perfume spray on zari borders.'],
    blouseIncluded: '0.85m contrast maroon blouse',
    lengthMeters: '5.5m saree + 0.85m blouse',
  },
  {
    id: 'vb-07',
    slug: 'peacock-indigo-jimikki-tissue-saree',
    sku: 'VGB-S-007',
    name: 'Peacock Indigo — Golden Jimikki Tissue Saree',
    category: 'sarees',
    fabric: 'Tissue silk',
    weaveFamily: 'Tissue & Organza',
    price: 890,
    mrp: 1180,
    isNew: true,
    isBestseller: true,
    rating: 4.8,
    reviewCount: 51,
    color: 'Royal Blue',
    colorHex: '#1E4A7A',
    occasions: ['Festive', 'Party'],
    images: [
      '/images/saree-royal-blue.jpg',
      '/images/saree-sungudi.jpg',
    ],
    shortDescription:
      'Vibrant peacock royal-blue tissue silk scattered with golden jimikki motifs and indigo pallu tassels.',
    details: [
      'Fabric: Featherweight tissue silk',
      'Motifs: Scattered gold zari buttas with hand-knotted tassels',
      'Weight: ~410g for effortless evening wear',
    ],
    careInstructions: ['Dry clean recommended or gentle cold dip wash.'],
    blouseIncluded: '0.85m matching royal blue blouse',
    lengthMeters: '5.5m saree + 0.85m blouse',
  },
  {
    id: 'vb-08',
    slug: 'obsidian-night-zari-tissue-saree',
    sku: 'VGB-S-008',
    name: 'Obsidian Zari — Charcoal Black Tissue Saree',
    category: 'sarees',
    fabric: 'Tissue silk',
    weaveFamily: 'Tissue & Organza',
    price: 950,
    mrp: 1290,
    isNew: false,
    isBestseller: true,
    rating: 4.7,
    reviewCount: 33,
    color: 'Black',
    colorHex: '#1D1B1C',
    occasions: ['Party', 'Festive'],
    images: [
      '/images/saree-black-zari.jpg',
      '/images/saree-plum.jpg',
    ],
    shortDescription:
      'Midnight charcoal tissue silk accented with warm antique gold polka dots and sleek woven borders.',
    details: [
      'Fabric: Crushed-sheen charcoal tissue silk',
      'Occasion: Cocktail receptions, evening sangeet & festive dinners',
    ],
    careInstructions: ['Dry clean only.'],
    blouseIncluded: '0.85m matching charcoal silk blouse',
    lengthMeters: '5.5m saree + 0.85m blouse',
  },
  {
    id: 'vb-09',
    slug: 'emerald-courtyard-zari-tissue-saree',
    sku: 'VGB-S-009',
    name: 'Emerald Courtyard — Golden Dot Tissue Saree',
    category: 'sarees',
    fabric: 'Tissue silk',
    weaveFamily: 'Tissue & Organza',
    price: 850,
    mrp: 1133,
    isNew: false,
    isBestseller: true,
    rating: 4.9,
    reviewCount: 64,
    color: 'Emerald',
    colorHex: '#235943',
    occasions: ['Festive', 'Wedding', 'Party'],
    images: [
      '/images/saree-royal-blue.jpg',
      '/images/saree-ivory.jpg',
    ],
    shortDescription:
      'Deep emerald tissue silk embellished with gold roundels and distinctive black hand-knotted tassels.',
    details: [
      'Fabric: Premium tissue silk with glossy evening sheen',
      'Detail: Gold circular motifs and ebony pallu tassels',
    ],
    careInstructions: ['Dry clean only.'],
    blouseIncluded: '0.85m emerald silk blouse',
    lengthMeters: '5.5m saree + 0.85m blouse',
  },
  {
    id: 'vb-10',
    slug: 'chettinad-wine-narayanpet-cotton-saree',
    sku: 'VGB-S-010',
    name: 'Chettinad Wine — Narayanpet Cotton Saree',
    category: 'sarees',
    fabric: 'Narayanpet cotton',
    weaveFamily: 'Sungudi & Cotton',
    price: 1099,
    mrp: 1465,
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewCount: 21,
    color: 'Kumkum',
    colorHex: '#7C1D2E',
    occasions: ['Festive', 'Everyday'],
    images: [
      '/images/saree-kumkum.jpg',
      '/images/saree-sungudi.jpg',
    ],
    shortDescription:
      'Deep wine-magenta handloom cotton woven with authentic Chettinad temple borders for effortless daily grace.',
    details: [
      'Fabric: Handloom Narayanpet cotton',
      'Border: Double-edge antique gold zari weave',
    ],
    careInstructions: ['Cold hand wash separately.', 'Dry in shade.'],
    blouseIncluded: '0.85m matching cotton blouse',
    lengthMeters: '5.5m saree + 0.85m blouse',
  },
  {
    id: 'vb-11',
    slug: 'meenakshi-bridal-stone-kumkum-saree',
    sku: 'VGB-S-011',
    name: 'Meenakshi Bridal — Stone Work Kumkum Saree',
    category: 'sarees',
    fabric: 'Bridal stone silk',
    weaveFamily: 'Kanchipuram',
    price: 1499,
    mrp: 1999,
    isNew: false,
    isBestseller: true,
    isBridal: true,
    rating: 5.0,
    reviewCount: 18,
    color: 'Kumkum',
    colorHex: '#7C1D2E',
    occasions: ['Wedding', 'Festive'],
    images: [
      '/images/saree-kumkum.jpg',
      '/images/bridal-hero.jpg',
    ],
    shortDescription:
      'Heirloom bridal kumkum saree finished with delicate hand-placed gold stones along an ornate pallu.',
    details: [
      'Fabric: Heavy-drape bridal silk',
      'Craft: Hand-embellished border with secure stone setting',
    ],
    careInstructions: ['Dry clean only.', 'Fold stone side inward in muslin wrap.'],
    blouseIncluded: '0.95m embroidered-border bridal blouse',
    lengthMeters: '5.5m saree + 0.95m blouse',
  },
  {
    id: 'vb-12',
    slug: 'madurai-dusk-plum-banarasi-saree',
    sku: 'VGB-S-012',
    name: 'Madurai Dusk — Banarasi Zari Brocade Saree',
    category: 'sarees',
    fabric: 'Katan Banarasi silk',
    weaveFamily: 'Banarasi',
    price: 1299,
    mrp: 1750,
    isNew: false,
    isBestseller: false,
    isBridal: true,
    rating: 4.8,
    reviewCount: 15,
    color: 'Plum',
    colorHex: '#4B1D3F',
    occasions: ['Wedding', 'Festive'],
    images: [
      '/images/saree-plum.jpg',
      '/images/saree-black-zari.jpg',
    ],
    shortDescription:
      'Twilight plum Banarasi brocade celebrating floral jaal artistry and rich heritage pallu weaving.',
    details: ['Fabric: Katan Banarasi silk', 'Weave: All-over subtle zari motif'],
    careInstructions: ['Dry clean only.'],
    blouseIncluded: '0.85m plum brocade blouse',
    lengthMeters: '5.5m saree + 0.85m blouse',
  },
  {
    id: 'vb-13',
    slug: 'kaveri-mist-pastel-tissue-saree',
    sku: 'VGB-S-013',
    name: 'Kaveri Mist — Pastel Ivory Gold Tissue Saree',
    category: 'sarees',
    fabric: 'Tissue silk',
    weaveFamily: 'Tissue & Organza',
    price: 899,
    mrp: 1199,
    isNew: false,
    isBestseller: false,
    rating: 4.7,
    reviewCount: 27,
    color: 'Ivory',
    colorHex: '#E8DEC8',
    occasions: ['Festive', 'Wedding', 'Everyday'],
    images: [
      '/images/saree-ivory.jpg',
      '/images/saree-rose.jpg',
    ],
    shortDescription:
      'Airy pearl-ivory tissue silk designed for sunlit morning ceremonies and minimal gold jewellery.',
    details: ['Fabric: Soft tissue silk', 'Feel: Crisp yet fluid 6-yard drape'],
    careInstructions: ['Dry clean only.'],
    blouseIncluded: '0.85m ivory blouse piece',
    lengthMeters: '5.5m saree + 0.85m blouse',
  },
  {
    id: 'vb-14',
    slug: 'temple-dawn-mustard-cotton-saree',
    sku: 'VGB-S-014',
    name: 'Temple Dawn — Mustard Border Cotton Saree',
    category: 'sarees',
    fabric: 'Narayanpet cotton',
    weaveFamily: 'Sungudi & Cotton',
    price: 999,
    mrp: 1350,
    isNew: false,
    isBestseller: false,
    rating: 4.6,
    reviewCount: 14,
    color: 'Mustard',
    colorHex: '#D1A032',
    occasions: ['Everyday', 'Festive'],
    images: [
      '/images/saree-mustard.jpg',
      '/images/saree-sungudi.jpg',
    ],
    shortDescription:
      'Warm saffron-mustard everyday handloom weave anchored by classic deep-maroon temple borders.',
    details: ['Fabric: Soft Narayanpet cotton', 'Finish: Pre-washed for zero shrinkage'],
    careInstructions: ['Gentle cold wash.'],
    blouseIncluded: '0.85m contrast maroon cotton blouse',
    lengthMeters: '5.5m saree + 0.85m blouse',
  },
  {
    id: 'vb-15',
    slug: 'gulab-wedding-stone-silk-saree',
    sku: 'VGB-S-015',
    name: 'Gulab Bridal — Scalloped Stone Silk Saree',
    category: 'sarees',
    fabric: 'Bridal stone silk',
    weaveFamily: 'Kanchipuram',
    price: 1499,
    mrp: 2099,
    isNew: true,
    isBestseller: false,
    isBridal: true,
    rating: 4.9,
    reviewCount: 22,
    color: 'Rose',
    colorHex: '#DDA4B4',
    occasions: ['Wedding', 'Festive'],
    images: [
      '/images/saree-rose.jpg',
      '/images/bridal-hero.jpg',
    ],
    shortDescription:
      'Soft rose-blush wedding silk with hand-embroidered scalloped zari border for engagements and receptions.',
    details: ['Fabric: Bridal stone silk', 'Craft: Scalloped cutwork zari border'],
    careInstructions: ['Dry clean only.'],
    blouseIncluded: '0.90m matching rose silk blouse',
    lengthMeters: '5.5m saree + 0.90m blouse',
  },
];

export const DEMO_FABRIC_LIST = [
  'Tissue silk',
  'Bridal stone silk',
  'Narayanpet cotton',
  'Katan Banarasi silk',
];

export function getProductsForMode(mode: DataFixtureMode): Product[] {
  switch (mode) {
    case 'worst':
      return WORST_CASE_PRODUCTS;
    case 'empty':
      return EMPTY_PRODUCTS;
    case 'one':
      return ONE_PRODUCT;
    case '1000':
      return THOUSAND_PRODUCTS;
    case 'demo':
    default:
      return DEMO_PRODUCTS;
  }
}

export const ACTIVE_DATA_MODE: DataFixtureMode = getActiveDataMode();

export const PRODUCTS: Product[] = import.meta.env.DEV
  ? getProductsForMode(ACTIVE_DATA_MODE)
  : DEMO_PRODUCTS;

export const FABRIC_LIST: string[] =
  import.meta.env.DEV && ACTIVE_DATA_MODE === 'worst'
    ? Array.from(new Set([...DEMO_FABRIC_LIST, ...WORST_CASE_PRODUCTS.map((p) => p.fabric)]))
    : DEMO_FABRIC_LIST;
