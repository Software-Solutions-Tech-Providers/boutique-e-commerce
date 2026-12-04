export interface VerifiedReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  productName: string;
  productSlug: string;
  quote: string;
  tags: string[];
  photo?: string;
}

export const STORE_RATING = {
  score: 4.9,
  count: 248,
};

export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: 'rev-1',
    author: 'Meenakshi R.',
    city: 'Chennai',
    rating: 5,
    date: '2026-11-18',
    productName: 'Rose Tissue Kanchipuram Saree',
    productSlug: 'rose-tissue-kanchipuram-saree',
    quote: 'The zari catches the evening light without feeling stiff. Draped effortlessly for my sister’s reception and arrived in 48 hours.',
    tags: ['True to drape', 'Lightweight zari', 'Gift-ready'],
    photo: '/images/saree-rose.jpg',
  },
  {
    id: 'rev-2',
    author: 'Kavitha S.',
    city: 'Bengaluru',
    rating: 5,
    date: '2026-11-10',
    productName: 'Madurai Sungudi Cotton Saree',
    productSlug: 'madurai-sungudi-cotton-saree',
    quote: 'Soft, breathable cotton right out of the box. The hand-tied dots have that authentic Madurai craft you rarely find online.',
    tags: ['Breathable cotton', 'Authentic weave'],
    photo: '/images/saree-sungudi.jpg',
  },
  {
    id: 'rev-3',
    author: 'Divya N.',
    city: 'Hyderabad',
    rating: 5,
    date: '2026-10-29',
    productName: 'Royal Blue Zari Banarasi Saree',
    productSlug: 'royal-blue-zari-banarasi-saree',
    quote: 'Rich colour, zero loose threads, and the blouse piece had plenty of margin. Worth every rupee for festive wear.',
    tags: ['Rich colour', 'Generous blouse'],
    photo: '/images/saree-royal-blue.jpg',
  },
  {
    id: 'rev-4',
    author: 'Ananya V.',
    city: 'Coimbatore',
    rating: 5,
    date: '2026-10-15',
    productName: 'Midnight Black Zari Saree',
    productSlug: 'midnight-black-zari-saree',
    quote: 'Understated and elegant. Wore it to a sangeet—got asked about the weave all night.',
    tags: ['True to drape', 'Small-batch finish'],
  },
  {
    id: 'rev-5',
    author: 'Priya M.',
    city: 'Madurai',
    rating: 5,
    date: '2026-10-08',
    productName: 'Rose Tissue Kanchipuram Saree',
    productSlug: 'rose-tissue-kanchipuram-saree',
    quote: 'Featherlight on the shoulder even after six hours at a temple wedding. The tissue sheen looks even richer in person.',
    tags: ['Lightweight zari', 'Wedding-ready'],
  },
  {
    id: 'rev-6',
    author: 'Lakshmi K.',
    city: 'Kochi',
    rating: 5,
    date: '2026-09-27',
    productName: 'Madurai Sungudi Cotton Saree',
    productSlug: 'madurai-sungudi-cotton-saree',
    quote: 'Zero starch stiffness and holds pleats neatly all day. Already ordered a second colourway for my mother.',
    tags: ['Breathable cotton', 'Easy pleats'],
  },
  {
    id: 'rev-7',
    author: 'Shruti P.',
    city: 'Pune',
    rating: 4,
    date: '2026-09-19',
    productName: 'Royal Blue Zari Banarasi Saree',
    productSlug: 'royal-blue-zari-banarasi-saree',
    quote: 'Gorgeous pallu detailing and neat finishing along the edges. Delivery took three days to Pune, well packed in muslin.',
    tags: ['Neat finishing', 'Gift-ready'],
  },
  {
    id: 'rev-8',
    author: 'Nandini R.',
    city: 'Mysuru',
    rating: 5,
    date: '2026-09-05',
    productName: 'Midnight Black Zari Saree',
    productSlug: 'midnight-black-zari-saree',
    quote: 'The gold zari border balances the deep black body without feeling loud. Easily my most-complimented festive saree.',
    tags: ['Rich colour', 'True to drape'],
  },
];
