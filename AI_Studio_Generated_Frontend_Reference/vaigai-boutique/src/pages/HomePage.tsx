import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { HeroCarousel } from '../components/home/HeroCarousel';
import { TrustStrip } from '../components/home/TrustStrip';
import { SectionHeader } from '../components/home/SectionHeader';
import { EditorialTile } from '../components/home/EditorialTile';
import { WatchAndBuyStrip } from '../components/home/WatchAndBuyStrip';
import { BridalEditBanner } from '../components/home/BridalEditBanner';
import { LoomProvenanceCard } from '../components/home/LoomProvenanceCard';
import { ProductCard } from '../components/catalog/ProductCard';
import { TestimonialsCarousel } from '../components/home/TestimonialsCarousel';
import { JsonLdSchema } from '../components/common/JsonLdSchema';

type CollectionTab = 'new' | 'bestsellers' | 'budget';

const OCCASION_TILES = [
  {
    title: 'Wedding',
    countText: '11 pieces',
    image: '/images/saree-rose.jpg',
    to: '/shop?occasion=Wedding',
  },
  {
    title: 'Festive and puja',
    countText: '15 pieces',
    image: '/images/saree-black-zari.jpg',
    to: '/shop?occasion=Festive',
  },
  {
    title: 'Party and sangeet',
    countText: '5 pieces',
    image: '/images/saree-royal-blue.jpg',
    to: '/shop?occasion=Party',
  },
  {
    title: 'Everyday grace',
    countText: '4 pieces',
    image: '/images/saree-sungudi.jpg',
    to: '/shop?occasion=Everyday',
  },
];

export const HomePage: React.FC = () => {
  const [showAllNew, setShowAllNew] = useState(false);
  const [collectionTab, setCollectionTab] = useState<CollectionTab>('new');
  const bestsellerTrackRef = useRef<HTMLDivElement>(null);

  const newArrivals = useMemo(
    () => PRODUCTS.filter((p) => p.isNew),
    [],
  );

  const visibleNewArrivals = showAllNew ? newArrivals.slice(0, 12) : newArrivals.slice(0, 4);

  const bestsellers = useMemo(
    () => PRODUCTS.filter((p) => p.isBestseller).slice(0, 12),
    [],
  );

  const collectionTabProducts = useMemo(() => {
    if (collectionTab === 'new') return PRODUCTS.filter((p) => p.isNew).slice(0, 4);
    if (collectionTab === 'bestsellers') return PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);
    return PRODUCTS.filter((p) => p.price <= 1200).slice(0, 4);
  }, [collectionTab]);

  return (
    <div>
      {/* 1. Hero Carousel */}
      <HeroCarousel />

      {/* 2. Trust Strip */}
      <TrustStrip />

      {/* 3. New Arrivals */}
      <section className="container-vb mt-14">
        <SectionHeader
          title="New arrivals"
          subtitle="Our latest handwoven pieces."
          viewAllTo="/shop?sort=new"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {visibleNewArrivals.length === 0 ? (
            <p className="col-span-full text-[14.5px] text-[var(--muted)] py-6">
              No pieces in this collection yet.
            </p>
          ) : (
            visibleNewArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>

        {newArrivals.length > 4 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllNew((prev) => !prev)}
              className="inline-flex items-center justify-center h-[46px] px-7 rounded-full border border-[var(--ink)]/25 bg-white text-[14px] font-semibold text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
            >
              {showAllNew ? 'Show fewer' : 'Show more'}
            </button>
          </div>
        )}
      </section>

      {/* 4 & 5. Shop by Category + Shop by Price */}
      <section className="container-vb mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <SectionHeader title="Shop by category" />
          <EditorialTile
            title="Sarees"
            countText={`${PRODUCTS.filter((p) => p.category === 'sarees').length} pieces`}
            image="/images/saree-kumkum.jpg"
            to="/shop/sarees"
            aspectClass="aspect-[4/4.6]"
          />
        </div>

        <div>
          <SectionHeader title="Shop by price" />
          <EditorialTile
            title="Under ₹1,500"
            countText={`${PRODUCTS.filter((p) => p.price <= 1500).length} pieces`}
            image="/images/saree-mustard.jpg"
            to="/shop?max=1500"
            aspectClass="aspect-[4/4.6]"
          />
        </div>
      </section>

      {/* 6. Shop by Occasion (4-col) */}
      <section className="container-vb mt-16">
        <SectionHeader
          title="Shop by occasion"
          subtitle="From morning pujas to evening sangeet."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {OCCASION_TILES.map((tile) => (
            <EditorialTile key={tile.title} {...tile} />
          ))}
        </div>
      </section>

      {/* 7. Bestsellers Carousel */}
      <section className="container-vb mt-16">
        <SectionHeader
          title="Bestsellers"
          subtitle="Most-loved weaves chosen by our patrons."
          viewAllTo="/shop?sort=pop"
          onPrev={() =>
            bestsellerTrackRef.current?.scrollBy({ left: -340, behavior: 'smooth' })
          }
          onNext={() =>
            bestsellerTrackRef.current?.scrollBy({ left: 340, behavior: 'smooth' })
          }
        />

        <div
          ref={bestsellerTrackRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-2"
        >
          {bestsellers.map((product) => (
            <div key={product.id} className="w-[210px] sm:w-[235px] shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* 8. Every Weave Has Its Own Story (Asymmetric 2-col Bento) */}
      <section className="container-vb mt-16">
        <SectionHeader
          title="Every weave has its own story"
          subtitle="Explore heritage clusters from Kanchipuram, Madurai and Varanasi."
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7">
            <EditorialTile
              title="Banarasi"
              countText="2 pieces"
              image="/images/saree-plum.jpg"
              to="/shop/sarees?fabric=Katan%20Banarasi%20silk"
              aspectClass="aspect-[4/4.2] lg:aspect-[16/13]"
            />
          </div>
          <div className="lg:col-span-5">
            <EditorialTile
              title="Cotton and handloom"
              countText="3 pieces"
              image="/images/saree-sungudi.jpg"
              to="/shop/sarees?fabric=Narayanpet%20cotton"
              aspectClass="aspect-[4/4.2] lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* 9. Watch and Buy Reels */}
      <WatchAndBuyStrip />

      {/* 10. Shop the Collection (Interactive Filter Tabs) */}
      <section className="container-vb mt-16">
        <SectionHeader
          title="Shop the collection"
          viewAllTo="/shop"
        />

        <div className="flex flex-wrap items-center gap-2.5 mb-7" role="tablist" aria-label="Collection tabs">
          {[
            { id: 'new' as const, label: 'New in' },
            { id: 'bestsellers' as const, label: 'Bestsellers' },
            { id: 'budget' as const, label: 'Under ₹1,200' },
          ].map((tab) => {
            const active = collectionTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCollectionTab(tab.id)}
                className={`h-10 px-5 rounded-full text-[14px] font-medium transition-colors border ${
                  active
                    ? 'bg-[var(--brand)] text-[var(--on-dark)] border-[var(--brand)]'
                    : 'bg-white text-[var(--ink)] border-[var(--line)] hover:border-[var(--brand)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {collectionTabProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 11. The Bridal Edit Full-Bleed Dark Banner */}
      <BridalEditBanner />

      {/* 12. From the Loom to Your Wardrobe */}
      <LoomProvenanceCard />

      {/* 12b. Customer Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* 13. Editorial Closing Statement */}
      <section className="container-vb mt-16 text-center py-6">
        <p className="font-serif-ed text-[30px] sm:text-[40px] leading-[1.2] text-[var(--ink)] max-w-xl mx-auto">
          Every saree is woven for someone. Find yours.
        </p>
        <Link
          to="/shop/sarees"
          className="inline-block mt-4 text-[15px] font-semibold text-[var(--brand)] underline underline-offset-4 hover:text-[var(--brand-hover)]"
        >
          Shop sarees
        </Link>
      </section>

      <JsonLdSchema products={visibleNewArrivals} />
    </div>
  );
};
