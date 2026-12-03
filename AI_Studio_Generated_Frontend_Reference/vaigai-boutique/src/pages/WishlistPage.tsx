import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import { ProductCard } from '../components/catalog/ProductCard';

export const WishlistPage: React.FC = () => {
  const { savedIds } = useWishlist();

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => savedIds.includes(p.id)),
    [savedIds],
  );

  return (
    <div className="container-vb py-12">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-8">
        <div>
          <h1 className="font-serif-ed text-[40px] font-medium text-[var(--ink)]">Wishlist</h1>
          <p className="text-[14.5px] text-[var(--muted)] mt-1">
            {savedProducts.length} saved {savedProducts.length === 1 ? 'piece' : 'pieces'} on this device
          </p>
        </div>
        <Link to="/shop" className="text-[14px] font-semibold text-[var(--brand)] hover:underline">
          Continue exploring
        </Link>
      </div>

      {savedProducts.length === 0 ? (
        <div className="soft-card p-10 text-center space-y-4 bg-white max-w-lg mx-auto">
          <p className="font-serif-ed text-[26px] text-[var(--ink)]">No saved weaves yet</p>
          <p className="text-[14px] text-[var(--muted)]">
            Tap the heart icon on any saree to bookmark it for your occasion or trousseau.
          </p>
          <Link
            to="/shop/sarees"
            className="inline-flex items-center h-11 px-7 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold"
          >
            Browse sarees
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
