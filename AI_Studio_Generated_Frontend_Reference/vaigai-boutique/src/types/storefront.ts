export type CategorySlug =
  | 'sarees'
  | 'lehengas'
  | 'kurtis'
  | 'co-ords'
  | 'jewellery';

export type OccasionType = 'Wedding' | 'Festive' | 'Party' | 'Everyday';

export type SortOption = 'pop' | 'new' | 'low' | 'high' | 'rating';

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  fabric: string;
  weaveFamily: 'Kanchipuram' | 'Sungudi & Cotton' | 'Banarasi' | 'Tissue & Organza';
  price: number;
  mrp: number;
  isNew?: boolean;
  isBestseller?: boolean;
  isBridal?: boolean;
  rating: number;
  reviewCount: number;
  color: string;
  colorHex: string;
  occasions: OccasionType[];
  images: string[];
  shortDescription: string;
  details: string[];
  careInstructions: string[];
  blouseIncluded: string;
  lengthMeters: string;
}

export interface ReelItem {
  id: string;
  title: string;
  caption: string;
  thumbnail: string;
  duration: string;
  productSlug: string;
  instagramUrl: string;
  fabricTag: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterState {
  category: CategorySlug | 'all';
  q: string;
  fabrics: string[];
  colors: string[];
  occasions: OccasionType[];
  maxPrice: number | null;
  sort: SortOption;
}

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'info' | 'success' | 'error';
}
