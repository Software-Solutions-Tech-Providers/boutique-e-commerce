import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import type { Product } from '../../types/storefront';
import { SafeImage } from '../common/SafeImage';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useUI } from '../../context/UIContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { isSaved, toggleSave } = useWishlist();
  const { showToast } = useUI();

  const saved = isSaved(product.id);
  const savings = Math.max(0, product.mrp - product.price);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleSave(product.id);
    showToast(
      added ? `Saved ${product.name} to wishlist` : `Removed from wishlist`,
      'info',
    );
  };

  const handleAddToBag = () => {
    addToCart(product, 1, true);
    showToast(`Added ${product.name} to bag`, 'success');
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] rounded-[20px] overflow-hidden bg-[var(--cream)] border border-[var(--soft-line)]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-top pimg-zoom"
          />
        </Link>

        {product.isNew && (
          <span className="absolute top-3 left-3 inline-flex items-center h-[26px] px-3 rounded-full bg-[var(--tint)] border border-[var(--tint-line)] text-[var(--brand)] text-[12px] font-semibold tracking-[0.01em]">
            New
          </span>
        )}

        {(product.isBestseller || product.isBridal) && (
          <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center h-[24px] px-2.5 rounded-full bg-[var(--ink)]/80 text-white text-[11.5px] font-medium tracking-[0.01em] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {product.isBridal ? 'Only 3 left' : 'Small-batch drop'}
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={`Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 shadow-sm flex items-center justify-center hover-scale-sm press-tactile ${
            saved ? 'text-[var(--brand)]' : 'text-[var(--ink)]'
          }`}
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.7}
            fill={saved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="mt-3 flex-1 flex flex-col">
        <Link
          to={`/product/${product.slug}`}
          title={product.name}
          className="font-serif-ed text-[18px] font-medium leading-[1.3] text-[var(--ink)] line-clamp-2 [overflow-wrap:anywhere] hover:text-[var(--brand)] transition-colors"
        >
          {product.name}
        </Link>
        <p title={product.fabric} className="mt-1 text-[13px] leading-[1.55] text-[var(--muted)] truncate">
          {product.fabric}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-2 tabular-nums">
          {savings > 0 && (
            <s className="text-[13px] text-[var(--soft)]">
              ₹{product.mrp.toLocaleString('en-IN')}
            </s>
          )}
          <span className="text-[15px] font-semibold text-[var(--ok)]">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {savings > 0 && (
            <span className="inline-flex items-center min-h-[22px] px-1.5 py-0.5 rounded-[6px] bg-[var(--ok)] text-white text-[11.5px] font-bold tracking-[0.02em] whitespace-nowrap">
              Save ₹{savings.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToBag}
          className="mt-auto pt-3 w-full"
        >
          <span className="flex items-center justify-center w-full h-[42px] rounded-full bg-[var(--tint)] border border-[var(--tint-line)] text-[var(--ink)] text-[14px] font-semibold hover:bg-[var(--brand)] hover:text-[var(--on-dark)] hover:border-[var(--brand)] press-tactile">
            Add to bag
          </span>
        </button>
      </div>
    </article>
  );
};
