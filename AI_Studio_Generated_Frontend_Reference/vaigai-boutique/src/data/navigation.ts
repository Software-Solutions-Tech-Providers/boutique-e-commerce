export interface MegaMenuColumn {
  heading: string;
  links: { label: string; to: string; count?: number }[];
  cta?: { label: string; to: string };
}

export interface NavItem {
  id: string;
  label: string;
  to: string;
  badge?: string;
  megaMenu?: MegaMenuColumn[];
}

export const ANNOUNCEMENTS = [
  'Order before 4 PM IST for same-day dispatch from Madurai · Free shipping above ₹1,499',
  'Free shipping above ₹1,499 across India · 30-day easy returns',
  'Handcrafted small-batch weaves from Madurai, Kanchipuram & Varanasi',
  'Cash on delivery available · Use VAIGAI10 for 10% off your first weave',
];

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    id: 'category',
    label: 'Shop by category',
    to: '/shop',
    megaMenu: [
      {
        heading: 'Category',
        links: [
          { label: 'Sarees', to: '/shop/sarees', count: 15 },
          { label: 'Lehengas', to: '/shop/lehengas', count: 0 },
          { label: 'Kurtis and sets', to: '/shop/kurtis', count: 0 },
          { label: 'Co-ords', to: '/shop/co-ords', count: 0 },
          { label: 'Jewellery', to: '/shop/jewellery', count: 0 },
        ],
        cta: { label: 'Shop all 15 pieces', to: '/shop' },
      },
      {
        heading: 'Occasion',
        links: [
          { label: 'Wedding', to: '/shop?occasion=Wedding', count: 11 },
          { label: 'Festive & puja', to: '/shop?occasion=Festive', count: 15 },
          { label: 'Party & sangeet', to: '/shop?occasion=Party', count: 4 },
          { label: 'Everyday grace', to: '/shop?occasion=Everyday', count: 4 },
        ],
      },
    ],
  },
  {
    id: 'bestsellers',
    label: 'Bestsellers',
    to: '/shop?sort=pop',
    badge: 'New',
  },
  {
    id: 'fabric',
    label: 'Shop by fabric',
    to: '/shop/sarees',
    megaMenu: [
      {
        heading: 'Heritage Weaves',
        links: [
          { label: 'Tissue silk', to: '/shop/sarees?fabric=Tissue%20silk', count: 6 },
          { label: 'Bridal stone silk', to: '/shop/sarees?fabric=Bridal%20stone%20silk', count: 4 },
          { label: 'Sungudi & Narayanpet cotton', to: '/shop/sarees?fabric=Narayanpet%20cotton', count: 3 },
          { label: 'Katan Banarasi silk', to: '/shop/sarees?fabric=Katan%20Banarasi%20silk', count: 2 },
        ],
        cta: { label: 'Explore all fabrics', to: '/shop/sarees' },
      },
      {
        heading: 'Curated Edits',
        links: [
          { label: 'Madurai Sungudi Specials', to: '/shop?q=Sungudi' },
          { label: 'Lightweight Zari Tissue', to: '/shop?q=Tissue' },
          { label: 'Temple Border Silks', to: '/shop?occasion=Wedding' },
        ],
      },
    ],
  },
  {
    id: 'price',
    label: 'Shop by price',
    to: '/shop?sort=low',
    megaMenu: [
      {
        heading: 'By Budget',
        links: [
          { label: 'Under ₹1,000', to: '/shop?max=1000', count: 8 },
          { label: 'Under ₹1,500', to: '/shop?max=1500', count: 15 },
          { label: 'Under ₹2,999', to: '/shop?max=2999', count: 15 },
          { label: 'Under ₹4,999', to: '/shop?max=4999', count: 15 },
        ],
      },
      {
        heading: 'Multi-Buy Offers',
        links: [
          { label: 'Buy 2, get 5% off', to: '/shop' },
          { label: 'Buy 3+, get 10% off', to: '/shop' },
          { label: 'New arrivals first', to: '/shop?sort=new' },
        ],
      },
    ],
  },
  {
    id: 'bridal',
    label: 'Bridal',
    to: '/bridal',
  },
];

export const TRENDING_SEARCHES = [
  'Kumkum',
  'Bridal',
  'Cotton',
  'Tissue silk',
  'Banarasi',
];

export const POPULAR_SEARCHES = [
  { label: 'Kanchipuram silk sarees', to: '/shop/sarees?fabric=Tissue%20silk' },
  { label: 'Banarasi sarees', to: '/shop/sarees?fabric=Katan%20Banarasi%20silk' },
  { label: 'Wedding silks', to: '/shop/sarees?occasion=Wedding' },
  { label: 'Party wear under ₹4,999', to: '/shop?occasion=Party&max=4999' },
  { label: 'Sarees under ₹2,999', to: '/shop/sarees?max=2999' },
  { label: 'Everyday cotton sarees', to: '/shop/sarees?fabric=Narayanpet%20cotton' },
  { label: 'Festive weaves', to: '/shop/sarees?occasion=Festive' },
  { label: 'Bridal edit', to: '/bridal' },
  { label: 'New arrivals', to: '/shop?sort=new' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'New in', to: '/shop?sort=new' },
      { label: 'Sarees', to: '/shop/sarees' },
      { label: 'Bridal', to: '/bridal' },
      { label: 'Kurtis and sets', to: '/shop/kurtis' },
      { label: 'Jewellery', to: '/shop/jewellery' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Track order', to: '/track' },
      { label: 'Returns and exchange', to: '/policy/refund-policy' },
      { label: 'Size guide', to: '#size-guide' },
      { label: 'Contact us', to: '/contact-us' },
      { label: 'My account', to: '/account' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Privacy policy', to: '/policy/privacy-policy' },
      { label: 'Terms of use', to: '/policy/terms-of-use' },
      { label: 'Refund and return policy', to: '/policy/refund-policy' },
      { label: 'Shipping policy', to: '/policy/shipping-policy' },
      { label: 'Grievance officer', to: '/policy/grievance-officer' },
    ],
  },
];
