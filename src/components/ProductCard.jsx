import React from 'react';
import { Heart } from 'lucide-react';

export default function ProductCard({ product, isWishlisted, onToggleWishlist, onSelect }) {
  return (
    <article className="product-card" onClick={() => onSelect(product)}>
      <div className="product-img-wrap">
        <img src={product.images[0]} alt={product.name} className="product-img" loading="lazy" />
        <button
          type="button"
          className="wishlist-btn"
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
        >
          <Heart
            size={15}
            strokeWidth={1.8}
            fill={isWishlisted ? '#54321F' : 'none'}
            color="#54321F"
          />
        </button>
      </div>

      <div className="product-info" style={{ padding: '8px 10px' }}>
        <span className="product-brand" style={{ fontSize: '0.65rem' }}>
          {product.category}
        </span>
        <h3 className="product-name" style={{ fontSize: '0.8rem' }}>
          {product.name}
        </h3>
      </div>
    </article>
  );
}
