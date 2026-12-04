import React from 'react';
import type { Product } from '../../types/storefront';
import { VERIFIED_REVIEWS } from '../../data/reviews';

interface JsonLdSchemaProps {
  products: Product[];
}

export const JsonLdSchema: React.FC<JsonLdSchemaProps> = ({ products }) => {
  const schemaData = products.slice(0, 6).map((product) => {
    const matchingReview =
      VERIFIED_REVIEWS.find((r) => r.productSlug === product.slug) ?? VERIFIED_REVIEWS[0];

    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      sku: product.sku,
      image: product.images,
      description: product.shortDescription,
      brand: {
        '@type': 'Brand',
        name: 'Vaigai Boutique',
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: product.price,
        availability: 'https://schema.org/InStock',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating,
        reviewCount: product.reviewCount,
        bestRating: 5,
        worstRating: 1,
      },
      review: matchingReview
        ? {
            '@type': 'Review',
            author: {
              '@type': 'Person',
              name: matchingReview.author,
            },
            datePublished: matchingReview.date,
            reviewBody: matchingReview.quote,
            reviewRating: {
              '@type': 'Rating',
              ratingValue: matchingReview.rating,
              bestRating: 5,
              worstRating: 1,
            },
          }
        : undefined,
    };
  });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
};
