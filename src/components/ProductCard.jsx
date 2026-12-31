import React, { useState } from 'react';
import { Heart } from 'lucide-react';

export default function ProductCard({ product, isWishlisted, onToggleWishlist, onSelect }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <article className="product-card" onClick={() => onSelect(product)}>
      <div className="product-img-wrap">
        {!imgLoaded && (
          <div
            className="skeleton-box"
            style={{ position: 'absolute', inset: 0, borderRadius: 0 }}
          />
        )}
        <img
          src={product.images[0]}
          alt={product.name}
          className="product-img"
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          style={{ opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.25s ease' }}
        />
        {product.stock === 0 && (
          <span
            style={{
              position: 'absolute',
              bottom: '8px',
              left: '8px',
              backgroundColor: '#9B3B3B',
              color: '#FFFDF9',
              fontSize: '0.62rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              padding: '3px 8px',
              borderRadius: '9999px',
              textTransform: 'uppercase',
            }}
          >
            OUT OF STOCK
          </span>
        )}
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
            fill={isWishlisted ? '#E05A8D' : 'none'}
            color={isWishlisted ? '#E05A8D' : '#54321F'}
          />
        </button>
      </div>

      <div className="product-info">
        <span className="product-brand">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <div className="price-row">
          <span className="price-selling">${product.sellingPrice}</span>
          {product.originalPrice > product.sellingPrice && (
            <span className="price-original">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </article>
  );
}
